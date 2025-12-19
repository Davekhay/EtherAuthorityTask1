// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

contract StudentRegistration {
    struct Student {
        string name;
        uint256 rollNo;
    }
    mapping(address => Student) public students;

    function register(string memory _name, uint256 _rollNo) public {
        students[msg.sender] = Student(_name, _rollNo);
    }
}
