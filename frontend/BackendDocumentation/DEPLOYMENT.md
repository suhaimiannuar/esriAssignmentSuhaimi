# Deployment Guide

## Quick Start (Development)

### Prerequisites
- .NET 8 SDK: https://dotnet.microsoft.com/download/dotnet/8.0
- Git (for cloning repository)

### Steps

1. **Navigate to project**
   ```bash
   cd /Users/suhaimiannuar/Development/nginxdir/esri_assignment/backend
   ```

2. **Restore dependencies**
   ```bash
   dotnet restore
   ```

3. **Build project**
   ```bash
   dotnet build
   ```

4. **Run API**
   ```bash
   dotnet run
   ```

5. **Access API**
   - API: http://localhost:5000
   - Swagger: http://localhost:5000/swagger

---

## Production Deployment Options

### Option 1: Docker Container

#### Create Dockerfile
```dockerfile
# /backend/Dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80
EXPOSE 443

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["BurgerAnalysisApi.csproj", "./"]
RUN dotnet restore "BurgerAnalysisApi.csproj"
COPY . .
RUN dotnet build "BurgerAnalysisApi.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "BurgerAnalysisApi.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "BurgerAnalysisApi.dll"]
```

#### Docker Commands
```bash
# Build image
docker build -t burger-api:latest .

# Run container
docker run -d -p 5000:80 --name burger-api burger-api:latest

# Check logs
docker logs burger-api

# Stop container
docker stop burger-api
```

#### Docker Compose
```yaml
# docker-compose.yml
version: '3.8'

services:
  api:
    build: .
    ports:
      - "5000:80"
    environment:
      - ASPNETCORE_ENVIRONMENT=Production
    restart: unless-stopped
```

---

### Option 2: Azure App Service

#### Publish Command
```bash
# Publish for Azure
dotnet publish -c Release -o ./publish

# Create zip
cd publish
zip -r ../burger-api.zip .
```

#### Azure CLI Deployment
```bash
# Login
az login

# Create resource group
az group create --name BurgerApiRG --location southeastasia

# Create App Service plan
az appservice plan create \
  --name BurgerApiPlan \
  --resource-group BurgerApiRG \
  --sku B1 \
  --is-linux

# Create web app
az webapp create \
  --name best-burger-api \
  --resource-group BurgerApiRG \
  --plan BurgerApiPlan \
  --runtime "DOTNET|8.0"

# Deploy
az webapp deployment source config-zip \
  --resource-group BurgerApiRG \
  --name best-burger-api \
  --src burger-api.zip
```

---

### Option 3: AWS Elastic Beanstalk

#### Setup
```bash
# Install EB CLI
pip install awsebcli

# Initialize
eb init -p "64bit Amazon Linux 2 v2.4.0 running .NET Core" -r ap-southeast-1

# Create environment
eb create burger-api-env

# Deploy
eb deploy
```

---

### Option 4: Linux Server (Ubuntu/Debian)

#### Install .NET Runtime
```bash
# Add Microsoft package repository
wget https://packages.microsoft.com/config/ubuntu/22.04/packages-microsoft-prod.deb
sudo dpkg -i packages-microsoft-prod.deb

# Install .NET runtime
sudo apt-get update
sudo apt-get install -y aspnetcore-runtime-8.0
```

#### Deploy Application
```bash
# Copy files to server
scp -r ./publish/* user@server:/var/www/burger-api/

# Create systemd service
sudo nano /etc/systemd/system/burger-api.service
```

#### Systemd Service File
```ini
[Unit]
Description=Best Burger API
After=network.target

[Service]
WorkingDirectory=/var/www/burger-api
ExecStart=/usr/bin/dotnet /var/www/burger-api/BurgerAnalysisApi.dll
Restart=always
RestartSec=10
KillSignal=SIGINT
SyslogIdentifier=burger-api
User=www-data
Environment=ASPNETCORE_ENVIRONMENT=Production
Environment=DOTNET_PRINT_TELEMETRY_MESSAGE=false

[Install]
WantedBy=multi-user.target
```

#### Start Service
```bash
# Enable and start
sudo systemctl enable burger-api
sudo systemctl start burger-api

# Check status
sudo systemctl status burger-api

# View logs
sudo journalctl -u burger-api -f
```

---

### Option 5: Nginx Reverse Proxy

#### Install Nginx
```bash
sudo apt-get install nginx
```

#### Configure Nginx
```nginx
# /etc/nginx/sites-available/burger-api
server {
    listen 80;
    server_name api.bestburger.com;
    
    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection keep-alive;
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

#### Enable Site
```bash
sudo ln -s /etc/nginx/sites-available/burger-api /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## Environment Configuration

### Development
```json
// appsettings.Development.json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Information"
    }
  },
  "AllowedHosts": "*"
}
```

### Production
```json
// appsettings.Production.json
{
  "Logging": {
    "LogLevel": {
      "Default": "Warning",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "api.bestburger.com"
}
```

---

## SSL/HTTPS Setup

### Let's Encrypt (Certbot)
```bash
# Install certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d api.bestburger.com

# Auto-renewal test
sudo certbot renew --dry-run
```

### Update appsettings
```json
{
  "Kestrel": {
    "Endpoints": {
      "Https": {
        "Url": "https://*:443",
        "Certificate": {
          "Path": "/etc/letsencrypt/live/api.bestburger.com/fullchain.pem",
          "KeyPath": "/etc/letsencrypt/live/api.bestburger.com/privkey.pem"
        }
      }
    }
  }
}
```

---

## Performance Optimization

### 1. Enable Response Compression
```csharp
// Program.cs
builder.Services.AddResponseCompression(options =>
{
    options.EnableForHttps = true;
});

app.UseResponseCompression();
```

### 2. Add Response Caching
```csharp
// Program.cs
builder.Services.AddResponseCaching();

app.UseResponseCaching();
```

### 3. Configure Kestrel
```json
// appsettings.Production.json
{
  "Kestrel": {
    "Limits": {
      "MaxConcurrentConnections": 100,
      "MaxConcurrentUpgradedConnections": 100,
      "MaxRequestBodySize": 10485760
    }
  }
}
```

---

## Monitoring & Logging

### Application Insights (Azure)
```bash
# Add package
dotnet add package Microsoft.ApplicationInsights.AspNetCore
```

```csharp
// Program.cs
builder.Services.AddApplicationInsightsTelemetry();
```

### Serilog
```bash
# Add packages
dotnet add package Serilog.AspNetCore
dotnet add package Serilog.Sinks.File
```

```csharp
// Program.cs
using Serilog;

Log.Logger = new LoggerConfiguration()
    .WriteTo.Console()
    .WriteTo.File("logs/api-.txt", rollingInterval: RollingInterval.Day)
    .CreateLogger();

builder.Host.UseSerilog();
```

---

## Health Checks

### Configure Health Checks
```csharp
// Program.cs
builder.Services.AddHealthChecks()
    .AddCheck("self", () => HealthCheckResult.Healthy());

app.MapHealthChecks("/health");
```

---

## CI/CD Pipeline

### GitHub Actions
```yaml
# .github/workflows/deploy.yml
name: Deploy API

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup .NET
      uses: actions/setup-dotnet@v3
      with:
        dotnet-version: '8.0.x'
    
    - name: Restore dependencies
      run: dotnet restore
    
    - name: Build
      run: dotnet build --configuration Release --no-restore
    
    - name: Test
      run: dotnet test --no-restore --verbosity normal
    
    - name: Publish
      run: dotnet publish -c Release -o ./publish
    
    - name: Deploy to Azure
      uses: azure/webapps-deploy@v2
      with:
        app-name: 'best-burger-api'
        publish-profile: ${{ secrets.AZURE_WEBAPP_PUBLISH_PROFILE }}
        package: ./publish
```

---

## Database Migration (Future)

### When moving to database:

```bash
# Add EF Core
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
dotnet add package Microsoft.EntityFrameworkCore.Design

# Create migration
dotnet ef migrations add InitialCreate

# Update database
dotnet ef database update
```

---

## Security Checklist

- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] API keys for authentication (if needed)
- [ ] Rate limiting implemented
- [ ] Input validation enabled
- [ ] SQL injection prevention (when using DB)
- [ ] XSS protection headers
- [ ] Security headers configured
- [ ] Secrets in environment variables
- [ ] Regular dependency updates

---

## Backup Strategy

### Data Backup
```bash
# Backup data files
tar -czf data-backup-$(date +%Y%m%d).tar.gz Data/

# Upload to S3
aws s3 cp data-backup-*.tar.gz s3://burger-api-backups/
```

---

## Scaling Considerations

### Horizontal Scaling
- Use load balancer (nginx, AWS ALB, Azure Load Balancer)
- Stateless application design
- Shared cache (Redis)
- Database connection pooling

### Vertical Scaling
- Increase CPU/Memory
- Optimize code
- Profile performance
- Identify bottlenecks

---

## Troubleshooting

### API Won't Start
```bash
# Check .NET installation
dotnet --version

# Check port availability
netstat -tuln | grep 5000

# Check logs
tail -f /var/log/burger-api/api.log
```

### High Memory Usage
```bash
# Monitor memory
dotnet-counters monitor --process-id <PID>

# Analyze dump
dotnet-dump collect --process-id <PID>
dotnet-dump analyze dump.dmp
```

### Slow Responses
```bash
# Enable detailed logging
export ASPNETCORE_ENVIRONMENT=Development

# Profile with dotnet-trace
dotnet-trace collect --process-id <PID>
```

---

## Support

For deployment issues:
1. Check logs first
2. Verify environment configuration
3. Test locally first
4. Review documentation
5. Contact DevOps team

---

**Last Updated**: October 2, 2025  
**Version**: 1.0.0
