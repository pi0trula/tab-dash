# TabDash

*TabDash is a minimal and customizable new tab dashboard for your browser, designed to keep your most important links and tools in one place.*

![Tabdash preview](docs/preview.png)

---

## ✨ Features

- 📁 File-based configuration (`.json`)
- 🧩 Simple and clean card layout
- 🎨 Customizable icons (local files or URLs)
- 🌈 Custom themes in a plain CSS file (`themes.css`), editable without rebuilding

---

## 🛠️ Tech Stack

### Frontend
- React
- TypeScript
- Vite
- [shadcn/ui](https://ui.shadcn.com/)
- Tailwind CSS

### Tooling / Runtime
- Docker

---

## 🚀 Getting Started + Development

### 1. Clone the repository

```bash
git clone https://github.com/pi0trula/tab-dash.git
cd tabdash
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the app

```bash
npm run dev
```

### 4. Open in browser

```
http://localhost:5173
```

---

## 🐳 Docker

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

## License

[MIT](./LICENSE)
