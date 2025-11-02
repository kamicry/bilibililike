# Bilibili Playlist Parser API

A simple API endpoint that parses Bilibili playlists and returns BV IDs in plain text format.

## Features

- Parse Bilibili playlist URLs or IDs
- Extract all video BV IDs from a playlist
- Return results in plain text format (one BV ID per line)
- Handle pagination automatically
- Graceful error handling

## Requirements

- Python 3.7+
- Flask
- requests

## Installation

1. Clone the repository
2. Install dependencies:

```bash
pip install -r requirements.txt
```

## Configuration

The application can be configured using environment variables. Copy `.env.example` to `.env` and adjust values as needed:

```bash
cp .env.example .env
```

Available environment variables:
- `FLASK_DEBUG`: Enable debug mode (default: False)
- `FLASK_HOST`: Host to bind to (default: 0.0.0.0)
- `FLASK_PORT`: Port to bind to (default: 5000)
- `REQUEST_TIMEOUT`: HTTP request timeout in seconds (default: 10)
- `PAGE_SIZE`: Number of items per page when fetching playlist (default: 20)
- `USER_AGENT`: Custom user agent string (optional)

## Usage

### Running the server

```bash
python app.py
```

The server will start on `http://localhost:5000`

### Running with Docker

```bash
docker build -t bilibili-parser .
docker run -p 5000:5000 bilibili-parser
```

Or use Docker Compose:

```bash
docker-compose up
```

### API Endpoints

#### Parse Playlist

**Endpoint:** `/api/playlist`

**Method:** `GET`

**Parameters:**
- `url` (optional): Full Bilibili playlist URL
- `id` (optional): Playlist ID (e.g., ml3399027968)

You must provide either `url` or `id`.

**Examples:**

Using full URL:
```bash
curl "http://localhost:5000/api/playlist?url=https://www.bilibili.com/list/ml3399027968"
```

Using playlist ID:
```bash
curl "http://localhost:5000/api/playlist?id=ml3399027968"
```

**Response:**

Plain text with one BV ID per line:
```
BV1xx411c7mD
BV1yy411c7mE
BV1zz411c7mF
```

#### Health Check

**Endpoint:** `/health`

**Method:** `GET`

Returns the health status of the API.

## Error Handling

The API handles the following error cases:

- **400 Bad Request**: Missing or invalid parameters
- **404 Not Found**: Playlist not found or empty
- **500 Internal Server Error**: Server-side errors during processing

## Input Formats

The API accepts:
- Full Bilibili playlist URLs: `https://www.bilibili.com/list/ml3399027968`
- Playlist IDs: `ml3399027968`

## Testing

Run the unit tests:

```bash
python test_api.py
```

Or use the example script to test the API manually:

```bash
chmod +x example_usage.sh
./example_usage.sh
```

See `USAGE_EXAMPLES.md` for more detailed usage examples.

## Technical Details

- Uses Bilibili's public API to fetch playlist data
- Handles pagination automatically to retrieve all videos
- Includes appropriate headers to ensure requests are accepted
- Implements timeout protection (configurable, default 10 seconds per request)
- Configurable via environment variables

## Limitations

- Subject to Bilibili's rate limiting
- Requires internet connection to fetch playlist data
- Only works with public playlists

## Project Structure

```
.
├── app.py                 # Main Flask application
├── config.py             # Configuration management
├── requirements.txt      # Python dependencies
├── test_api.py          # Unit tests
├── Dockerfile           # Docker configuration
├── docker-compose.yml   # Docker Compose configuration
├── example_usage.sh     # Example usage script
├── .env.example         # Environment variables template
├── USAGE_EXAMPLES.md    # Detailed usage examples
└── README.md           # This file
```

## License

MIT
