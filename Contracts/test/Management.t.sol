// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import {Test} from "forge-std/Test.sol";
import {StudentRegistration} from "src/StudentRegistration.sol";
import {Voting} from "src/Voting.sol";
import {InternshipStatus} from "src/InternshipStatus.sol";

contract ManagementTest is Test {
    StudentRegistration reg;
    Voting voting;
    InternshipStatus status;

    function setUp() public {
        reg = new StudentRegistration();
        voting = new Voting();
        status = new InternshipStatus();
    }

    function test_Registration() public {
        reg.register("Dikshit", 2025);
        (string memory name, uint256 roll) = reg.students(address(this));
        assertEq(name, "Dikshit");
        assertEq(roll, 2025);
    }

    function test_Voting() public {
        voting.vote("Solidity");
        assertEq(voting.votes("Solidity"), 1);
    }

    function test_UpdateStatus() public {
        status.updateTask("Completed Week 1");
        assertEq(status.currentTask(), "Completed Week 1");
    }
}
