#!/usr/bin/env ruby
# Rock-solid local HTTP server for macOS without sendfile Errno::EPERM issues
require 'webrick'

port = 8000
root = File.expand_path(__dir__)

MIME_TYPES = {
  '.html' => 'text/html; charset=utf-8',
  '.htm'  => 'text/html; charset=utf-8',
  '.css'  => 'text/css; charset=utf-8',
  '.js'   => 'application/javascript; charset=utf-8',
  '.json' => 'application/json; charset=utf-8',
  '.svg'  => 'image/svg+xml',
  '.png'  => 'image/png',
  '.jpg'  => 'image/jpeg',
  '.jpeg' => 'image/jpeg',
  '.gif'  => 'image/gif',
  '.ico'  => 'image/x-icon',
  '.webp' => 'image/webp',
  '.woff' => 'font/woff',
  '.woff2'=> 'font/woff2',
  '.ttf'  => 'font/ttf'
}

class SafeFileServlet < WEBrick::HTTPServlet::AbstractServlet
  def initialize(server, root_dir)
    super(server)
    @root_dir = root_dir
  end

  def do_GET(req, res)
    path = req.path
    path = '/index.html' if path == '/' || path.empty?

    # Clean path to prevent directory traversal
    clean_path = File.expand_path(File.join(@root_dir, path))
    unless clean_path.start_with?(@root_dir)
      res.status = 403
      res.body = "Forbidden"
      return
    end

    if File.directory?(clean_path)
      clean_path = File.join(clean_path, 'index.html')
    end

    if File.file?(clean_path)
      ext = File.extname(clean_path).downcase
      content_type = MIME_TYPES[ext] || 'application/octet-stream'
      
      # Read into string in memory to prevent sendfile/copy_stream EPERM errors
      content = File.binread(clean_path)
      
      res.status = 200
      res['Content-Type'] = content_type
      res['Content-Length'] = content.bytesize.to_s
      res['Cache-Control'] = 'no-cache, no-store, must-revalidate'
      res['Access-Control-Allow-Origin'] = '*'
      res.body = content
    else
      res.status = 404
      res['Content-Type'] = 'text/plain'
      res.body = "404 Not Found: #{path}"
    end
  end
end

server = nil
(port..(port + 10)).each do |p|
  begin
    server = WEBrick::HTTPServer.new(
      Port: p,
      AccessLog: [],
      Logger: WEBrick::Log.new($stderr, WEBrick::Log::INFO)
    )
    port = p
    break
  rescue Errno::EADDRINUSE
    next
  end
end

if server
  server.mount('/', SafeFileServlet, root)
  trap('INT') { server.shutdown }
  puts "=================================================="
  puts "🌲 Maryland Tree Service Website Running Smoothly!"
  puts "👉 Access here: http://localhost:#{port}"
  puts "📁 Serving directory: #{root}"
  puts "=================================================="
  $stdout.flush
  server.start
else
  puts "Error: Could not bind to an open port."
end
