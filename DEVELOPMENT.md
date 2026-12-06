# Development

## 1. Clone the repository

```bash
git clone https://github.com/pi0trula/tab-dash.git
cd tabdash
```

## 2. Install dependencies

```bash
npm install
```

## 3. Run the app

```bash
npm run dev
```

## 4. Open in browser

```
http://localhost:5173
```

---

## Docker

You can also run TabDash using Docker and Docker Compose.

### 1. Build the image

```bash
git clone https://github.com/pi0trula/tab-dash.git
cd tabdash
docker build -t tabdash .
```

### 2. Edit docker-compose.yml

Customize the `docker-compose.yml` file according to your needs.

> [!WARNING]
> Make sure to update the volume paths:
>
> ```
> volumes:
>   - "path/to/config.json:/app/config.json"
>   - "path/to/themes.css:/app/themes.css"
>   - "path/to/icons:/app/icons"
> ```

### 3. Start the container

```
docker compose up -d
```

### 4. Stop the container

```
docker compose down
```
