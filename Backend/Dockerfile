# Multi-stage Dockerfile for DVocab .NET 10 Web API (Render Free Tier ready)
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Copy csproj files first for better layer caching
COPY src/DVocab.Domain/DVocab.Domain.csproj src/DVocab.Domain/
COPY src/DVocab.Application/DVocab.Application.csproj src/DVocab.Application/
COPY src/DVocab.Infrastructure/DVocab.Infrastructure.csproj src/DVocab.Infrastructure/
COPY src/DVocab.Api/DVocab.Api.csproj src/DVocab.Api/

RUN dotnet restore src/DVocab.Api/DVocab.Api.csproj

# Copy full source & 21,300+ word SeedPacks
COPY src/ src/

RUN dotnet publish src/DVocab.Api/DVocab.Api.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .

ENV ASPNETCORE_ENVIRONMENT=Production
EXPOSE 5080

# Render dynamically sets $PORT; fallback to 5080 locally
ENTRYPOINT ["sh", "-c", "exec dotnet DVocab.Api.dll --urls http://0.0.0.0:${PORT:-5080}"]
