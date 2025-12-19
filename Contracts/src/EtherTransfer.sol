// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

contract EtherTransfer {
    receive() external payable {}

    function sendEther(address payable _to) public payable {
        (bool sent,) = _to.call{value: msg.value}("");
        require(sent, "Failed to send");
    }
}
