import { cppRunner } from "./src/runner/cppRunner.js";

const result = await cppRunner(
    `#include<iostream>

using namespace std;

int main(){

    cout<<"Hello Docker";

    return 0;

}`
);

console.log(result);