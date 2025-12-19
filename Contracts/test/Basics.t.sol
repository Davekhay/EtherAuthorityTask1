// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import {Test} from "forge-std/Test.sol";
import {HelloWorld} from "src/HelloWorld.sol";
import {SimpleStorage} from "src/SimpleStorage.sol";
import {Counter} from "src/Counter.sol";

contract BasicsTest is Test {
    HelloWorld hello;
    SimpleStorage storageContract;
    Counter counter;

    function setUp() public {
        hello = new HelloWorld();
        storageContract = new SimpleStorage();
        counter = new Counter();
    }

    function test_HelloWorld() public {
        assertEq(hello.message(), "Hello World");
    }

    function test_SimpleStorage() public {
        storageContract.set(42);
        assertEq(storageContract.get(), 42);
    }

    function test_Counter() public {
        counter.increment();
        assertEq(counter.count(), 1);
        counter.decrement();
        assertEq(counter.count(), 0);
    }
}
