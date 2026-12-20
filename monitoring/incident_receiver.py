import json
from http.server import BaseHTTPRequestHandler, HTTPServer


class IncidentReceiver(BaseHTTPRequestHandler):

    def do_POST(self):
        if self.path not in ("/critical", "/warning"):
            self.send_error(404)
            return

        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 1048576:
                self.send_error(413)
                return

            data = json.loads(self.rfile.read(size))

            for alert in data["alerts"]:
                labels = alert["labels"]

                print(json.dumps({
                    "status": alert["status"],
                    "severity": labels.get("severity"),
                    "server": labels.get("server"),
                    "alert": labels.get("alertname"),
                    "started_at": alert.get("startsAt")
                }), flush=True)

            self.send_response(200)
            self.end_headers()
            self.wfile.write(b"Incident recorded")

        except (ValueError, KeyError, TypeError):
            self.send_error(400)


HTTPServer(
    ("127.0.0.1", 9095),
    IncidentReceiver
).serve_forever()
