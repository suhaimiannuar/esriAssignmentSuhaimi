#!/bin/bash

echo "========================================="
echo "Best Burger Teramat Viral API Tests"
echo "========================================="
echo ""

echo "1. Health Check:"
echo "----------------"
curl -s http://localhost:5000/api/health | python3 -m json.tool
echo -e "\n"

echo "2. Get Filter Options:"
echo "----------------------"
curl -s http://localhost:5000/api/analysis/filters | python3 -m json.tool
echo -e "\n"

echo "3. Analyze All Roads:"
echo "---------------------"
curl -s http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{}' | python3 -m json.tool | head -50
echo -e "\n"

echo "4. Filter by City (Klang):"
echo "--------------------------"
curl -s http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{"city": "Klang"}' | python3 -m json.tool | head -50
echo -e "\n"

echo "5. Filter by Road Type (Expressway):"
echo "-------------------------------------"
curl -s http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{"roadType": "expressway"}' | python3 -m json.tool | head -50
echo -e "\n"

echo "6. Filter by Minimum Lanes (4+):"
echo "---------------------------------"
curl -s http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{"minLanes": 4}' | python3 -m json.tool | head -50
echo -e "\n"

echo "7. Combined Filters (Klang + Expressway + 4 lanes):"
echo "---------------------------------------------------"
curl -s http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{"city": "Klang", "roadType": "expressway", "minLanes": 4}' | python3 -m json.tool
echo -e "\n"

echo "========================================="
echo "All tests completed!"
echo "========================================="
