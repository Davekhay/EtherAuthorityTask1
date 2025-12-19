// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

contract AccountOwnership {
    address public currentOwner;

    constructor() {
        currentOwner = msg.sender;
    }

    function changeOwner(address _newOwner) public {
        require(msg.sender == currentOwner, "Unauthorized");
        currentOwner = _newOwner;
    }
}
