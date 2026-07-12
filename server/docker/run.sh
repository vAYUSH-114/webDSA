#!/bin/bash

set -e

g++ main.cpp -o main

./main < input.txt