// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract InternshipStatus {
    string public currentTask;

    function updateTask(string memory _newTask) public {
        currentTask = _newTask;
    }
}
