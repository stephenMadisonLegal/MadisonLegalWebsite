# Deploying MadisonLegal with PM2 and NGINX

Since this is a Vite (React) application, running `npm run build` generates a `dist/` directory containing purely static files (HTML, CSS, JS). 

Normally, the best practice is to let NGINX serve these static files directly. However, if you specifically want to run the app using PM2 on a specific local port and then reverse-proxy it through NGINX, here is exactly how you do it.

## Step 1: Build the Application
Before serving the application, you need to compile the production build.
Run this inside your project directory (the inner `MadisonLegal` folder where `package.json` is located):
```bash
npm run build
```
This creates a `dist/` folder containing your optimized production files.

## Step 2: Serve with PM2 on a Specific Port
To serve the static `dist/` directory using PM2, we use PM2's built-in static server functionality.

1. Install PM2 globally if you haven't already:
   ```bash
   npm install -g pm2
   ```

2. Start the PM2 static server. We'll name the process `madison-legal` and expose it on a specific port (e.g., `3000`):
   ```bash
   pm2 serve dist/ 3000 --name "madison-legal" --spa
   ```
   *Note: The `--spa` flag is crucial. It tells PM2 to redirect all 404 requests back to `index.html`, which is absolutely required if you ever add React Router.*

3. Save the PM2 process list so it restarts automatically on server reboots:
   ```bash
   pm2 save
   ```

## Step 3: Configure NGINX as a Reverse Proxy
Now that the app is running locally on port `3000` via PM2, you configure NGINX to intercept public traffic (Port 80/443) and route it to that internal port.

1. Create or edit your NGINX site configuration file (e.g., `/etc/nginx/sites-available/madisonlegal`):
   
   ```nginx
   server {
       listen 80;
       server_name madisonlegal.ai www.madisonlegal.ai; # Replace with your actual domain or IP

       location / {
           # Route traffic to the local PM2 port
           proxy_pass http://localhost:3000;
           
           # Forward essential headers
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

2. Enable the site and restart NGINX:
   ```bash
   # Create a symlink to enable the site
   sudo ln -s /etc/nginx/sites-available/madisonlegal /etc/nginx/sites-enabled/
   
   # Test NGINX configuration for syntax errors
   sudo nginx -t
   
   # Restart NGINX to apply the changes
   sudo systemctl restart nginx
   ```

---

## Alternative (Recommended): Pure NGINX (No PM2)
Because Vite apps are **purely static** after building, you really do not need PM2 for the frontend. NGINX is heavily optimized for serving static files directly from disk and is much faster than running a PM2 Node server simply to serve files.

If you decide to skip PM2, your NGINX config would look like this instead:

```nginx
server {
    listen 80;
    server_name madisonlegal.ai www.madisonlegal.ai;

    # Point directly to your Vite build output directory
    root /full/path/to/MadisonLegal/MadisonLegal/dist;
    index index.html;

    location / {
        # This acts exactly like the PM2 --spa flag
        try_files $uri $uri/ /index.html;
    }
}
```
If you ever create an Express.js backend for this site, you would use PM2 for the backend, and pure NGINX for the frontend!
