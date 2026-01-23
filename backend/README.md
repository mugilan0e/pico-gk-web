# PicoAPI - PicoGK Web API

ASP.NET Core Web API for generating 3D models using PicoGK.

## Endpoints

### POST /api/generate/rocket
Generate a rocket nozzle STL file.

**Request Body:**
```json
{
  "height": 80.0,
  "throatRadius": 12.0,
  "exitRadius": 35.0,
  "wallThickness": 2.0
}
```

**Response:** STL file (application/octet-stream)

### POST /api/generate/gyroid
Generate a gyroid structure STL file.

**Request Body:**
```json
{
  "cellSize": 12.0,
  "thickness": 1.5,
  "boundingBoxSize": 50.0
}
```

**Response:** STL file (application/octet-stream)

## Local Development

```bash
dotnet build
dotnet run
```

API will be available at `http://localhost:5000`

## Docker Build & Run

```bash
docker build -t picoapi .
docker run -p 8080:8080 picoapi
```

## Deploy to Render.com

1. Push code to GitHub
2. Create a new Web Service on Render.com
3. Connect to your repo, set root directory to `backend/`
4. Use default Docker build settings
5. Set port to 8080
