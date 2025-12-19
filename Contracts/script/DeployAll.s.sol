// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;
import {Script} from "forge-std/Script.sol";
import {HelloWorld} from "src/HelloWorld.sol";
import {Counter} from "src/Counter.sol";
import {SimpleStorage} from "src/SimpleStorage.sol";
import {Ownable} from "src/Ownable.sol";
import {EtherTransfer} from "src/EtherTransfer.sol";
import {AccountOwnership} from "src/AccountOwnership.sol";
import {StudentRegistration} from "src/StudentRegistration.sol";
import {Voting} from "src/Voting.sol";
import {InternshipStatus} from "src/InternshipStatus.sol";

contract DeployAll is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        vm.startBroadcast(deployerPrivateKey);

        new HelloWorld();
        new Counter();
        new SimpleStorage();
        new Ownable();
        new EtherTransfer();
        new AccountOwnership();
        new StudentRegistration();
        new Voting();
        new InternshipStatus();

        vm.stopBroadcast();
    }
}
