# small file server for this Mac only: serve.rb FOLDER PORT
require 'webrick'
types = WEBrick::HTTPUtils::DefaultMimeTypes.merge('html' => 'text/html; charset=utf-8', 'js' => 'text/javascript', 'json' => 'application/json', 'avif' => 'image/avif',
  'webp' => 'image/webp', 'woff2' => 'font/woff2', 'wasm' => 'application/wasm', 'gz' => 'application/octet-stream', 'exr' => 'application/octet-stream')
quiet = WEBrick::Log.new(File::NULL)
s = WEBrick::HTTPServer.new(BindAddress: '127.0.0.1', Port: ARGV[1].to_i, DocumentRoot: File.expand_path(ARGV[0]), MimeTypes: types, Logger: quiet, AccessLog: [])
%w[INT TERM HUP].each { |n| trap(n) { s.shutdown } }
s.start
