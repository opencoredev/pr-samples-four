package main

import (
	"golang.org/x/tools/go/analysis/multichecker"

	"code.example.com/redis/go-redis/internal/customvet/checks/setval"
)

func main() {
	multichecker.Main(
		setval.Analyzer,
	)
}
