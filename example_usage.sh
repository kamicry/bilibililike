#!/bin/bash

echo "=== Bilibili Playlist Parser API - Example Usage ==="
echo ""

BASE_URL="http://localhost:5000"

echo "1. Health check:"
curl -s "${BASE_URL}/health"
echo -e "\n"

echo "2. Parse playlist by URL:"
curl -s "${BASE_URL}/api/playlist?url=https://www.bilibili.com/list/ml3399027968"
echo ""

echo "3. Parse playlist by ID:"
curl -s "${BASE_URL}/api/playlist?id=ml3399027968"
echo ""

echo "4. Test error handling (missing parameter):"
curl -s "${BASE_URL}/api/playlist"
echo ""

echo "5. Test error handling (invalid format):"
curl -s "${BASE_URL}/api/playlist?url=invalid_url"
echo ""
