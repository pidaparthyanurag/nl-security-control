#!/bin/bash

echo "Running Backend Tests..."
cd backend
npm test -- --coverage

echo ""
echo "Running Frontend Tests..."
cd ../frontend
npm test -- --coverage

echo ""
echo "All tests completed!"
