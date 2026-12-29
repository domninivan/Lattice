package config

import (
	"errors"
	"fmt"
	"net"
	"net/url"
	"os"
	"strconv"
	"strings"
	"time"

	"github.com/joho/godotenv"
)

type Config struct {
	DatabaseURL        string
	ServerPort         int
	LogLevel           string
	LogFormat          string
	Timezone           *time.Location
	CORSAllowedOrigins []string
}

func Load() (*Config, error) {
	if err := godotenv.Load(); err != nil && !errors.Is(err, os.ErrNotExist) {
		return nil, fmt.Errorf("config: load .env: %w", err)
	}

	port, err := resolvePort()
	if err != nil {
		return nil, err
	}

	dbURL, err := resolveDatabaseURL()
	if err != nil {
		return nil, err
	}

	tzName := getenv("TIME_ZONE", "Europe/Moscow")
	tz, err := time.LoadLocation(tzName)
	if err != nil {
		return nil, fmt.Errorf("config: invalid TIME_ZONE %q: %w", tzName, err)
	}

	cfg := &Config{
		DatabaseURL:        dbURL,
		ServerPort:         port,
		LogLevel:           strings.ToUpper(getenv("LOG_LEVEL", "INFO")),
		LogFormat:          strings.ToLower(getenv("LOG_FORMAT", "text")),
		Timezone:           tz,
		CORSAllowedOrigins: parseCSV(getenv("CORS_ALLOWED_ORIGINS", "http://localhost:5173")),
	}

	if err := cfg.validate(); err != nil {
		return nil, err
	}

	return cfg, nil
}

func (c *Config) validate() error {
	switch c.LogFormat {
	case "text", "json":
	default:
		return fmt.Errorf("config: invalid LOG_FORMAT %q (expected text or json)", c.LogFormat)
	}
	return nil
}

func resolveDatabaseURL() (string, error) {
	if raw := getenv("DATABASE_URL", ""); raw != "" {
		u, err := url.Parse(raw)
		if err != nil || u.Scheme == "" || u.Host == "" {
			return "", fmt.Errorf("config: invalid DATABASE_URL")
		}
		return raw, nil
	}

	host := getenv("POSTGRES_HOST", "localhost")
	portStr := getenv("POSTGRES_PORT", "5432")
	if p, err := strconv.Atoi(portStr); err != nil || p < 1 || p > 65535 {
		return "", fmt.Errorf("config: invalid POSTGRES_PORT %q", portStr)
	}

	user := getenv("POSTGRES_USER", "lattice")
	pass := getenv("POSTGRES_PASSWORD", "lattice")
	db := getenv("POSTGRES_DB", "lattice")
	ssl := getenv("POSTGRES_SSLMODE", "disable")

	u := &url.URL{
		Scheme:   "postgres",
		User:     url.UserPassword(user, pass),
		Host:     net.JoinHostPort(host, portStr),
		Path:     "/" + db,
		RawQuery: "sslmode=" + url.QueryEscape(ssl),
	}
	return u.String(), nil
}

func resolvePort() (int, error) {
	for _, key := range []string{"SERVER_PORT", "PORT"} {
		if val := getenv(key, ""); val != "" {
			p, err := strconv.Atoi(val)
			if err != nil || p < 1 || p > 65535 {
				return 0, fmt.Errorf("config: invalid %s %q", key, val)
			}
			return p, nil
		}
	}
	return 8080, nil
}

func getenv(key, def string) string {
	if v := strings.TrimSpace(os.Getenv(key)); v != "" {
		return v
	}
	return def
}

func parseCSV(raw string) []string {
	parts := strings.Split(raw, ",")
	out := make([]string, 0, len(parts))
	for _, p := range parts {
		if trimmed := strings.TrimSpace(p); trimmed != "" {
			out = append(out, trimmed)
		}
	}
	return out
}
