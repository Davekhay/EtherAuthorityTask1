// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import {Test} from "forge-std/Test.sol";
import {Ownable} from "src/Ownable.sol";
import {EtherTransfer} from "src/EtherTransfer.sol";
import {AccountOwnership} from "src/AccountOwnership.sol";

contract AccessTest is Test {
    Ownable ownable;
    EtherTransfer ethTransfer;
    AccountOwnership account;
    address user = address(0xABCD);

    function setUp() public {
        ownable = new Ownable();
        ethTransfer = new EtherTransfer();
        account = new AccountOwnership();
    }

    function test_Ownership() public {
        assertEq(ownable.owner(), address(this));
    }

    function test_TransferEther() public {
        vm.deal(address(this), 1 ether);
        ethTransfer.sendEther{value: 0.5 ether}(payable(user));
        assertEq(user.balance, 0.5 ether);
    }

    function test_ChangeOwner() public {
        account.changeOwner(user);
        assertEq(account.currentOwner(), user);
    }
}
