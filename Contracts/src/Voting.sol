// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

contract Voting {
    mapping(string => uint256) public votes;

    function vote(string memory _candidate) public {
        votes[_candidate] += 1;
    }
}
