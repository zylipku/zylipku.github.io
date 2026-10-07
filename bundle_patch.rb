require 'win32/registry'

module Win32
  class Registry
    WCHAR_ENC = 'UTF-16LE'.freeze unless const_defined?(:WCHAR_ENC)

    unless method_defined?(:_orig_read_safe)
      alias_method :_orig_read_safe, :read

      def read(name, *rtype)
        _orig_read_safe(name, *rtype)
      rescue Encoding::InvalidByteSequenceError, Encoding::UndefinedConversionError
        type, data = API.QueryValue(@hkey, name)
        unless rtype.empty? or rtype.include?(type)
          raise TypeError, "Type mismatch"
        end
        opts = { invalid: :replace, undef: :replace, replace: '' }
        case type
        when Registry::REG_SZ, Registry::REG_EXPAND_SZ
          [type, data.encode(name.encoding, WCHAR_ENC, **opts).chop]
        when Registry::REG_MULTI_SZ
          [type, data.encode(name.encoding, WCHAR_ENC, **opts).split(/\0/)]
        else
          raise
        end
      end
    end
  end
end

# ---------------------------------------------------------------------------
# Workaround #2: Win32::Resolv.get_info blows up on a malformed DNS value.
#
# One NIC under
#   HKLM\SYSTEM\CurrentControlSet\Services\Tcpip\Parameters\Interfaces\
#     {a28ccd97-ad7f-455e-9ab5-18b4dbc028ec}
# holds a REG_SZ whose raw payload has an odd byte length, so win32/resolv.so
# aborts with `RuntimeError: invalid size returned: 3`. Anything that pulls in
# net/http -- Bundler included -- requires resolv, resolv builds its default
# resolver at load time, and the whole process dies before it can fetch a gem.
#
# Ruby's Resolv isn't what actually resolves hostnames here (Socket uses the
# OS resolver), so falling back to the plain DNS server list is enough.
require 'win32/resolv'

module Win32
  module Resolv
    class << self
      unless private_method_defined?(:_orig_get_info) || method_defined?(:_orig_get_info)
        alias_method :_orig_get_info, :get_info

        def get_info
          _orig_get_info
        rescue RuntimeError,
               Encoding::InvalidByteSequenceError,
               Encoding::UndefinedConversionError,
               Encoding::CompatibilityError
          nameserver = begin
                         get_dns_server_list
                       rescue StandardError
                         []
                       end
          [[], Array(nameserver)]
        end

        private :_orig_get_info, :get_info
      end
    end
  end
end
