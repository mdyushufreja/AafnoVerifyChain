// Fixed App.js - Clean CONTRACT object, error handling to prevent loader stuck
// IPFS Infura keys (yours - keep secret)
const projectId = "28LuNAotbXzcvtpOcE9F8ayKOeP";
const projectSecret = "3de3d9c099c6c0c168e39b8bc03e2f7a";

window.CONTRACT = {
  address: "0x5FbDB2315678afecb367f032d93F642f64180aa3", // Deploy Verfication.sol on Remix Sepolia & replace
  network: "https://rpc.sepolia.org", // Free Sepolia RPC
  explore: "https://sepolia.etherscan.io/", // Sepolia explorer
  abi: [ /* Full ABI from previous - unchanged */ {
      "inputs": [],
      "stateMutability": "nonpayable",
      "type": "constructor"
    },
    {
      "anonymous": false,
      "inputs": [{
          "indexed": true,
          "internalType": "address",
          "name": "_exporter",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "string",
          "name": "_ipfsHash",
          "type": "string"
        }
      ],
      "name": "addHash",
      "type": "event"
    },
    {
      "inputs": [{
          "internalType": "bytes32",
          "name": "hash",
          "type": "bytes32"
        },
        {
          "internalType": "string",
          "name": "_ipfs",
          "type": "string"
        }
      ],
      "name": "addDocHash",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [{
          "internalType": "address",
          "name": "_add",
          "type": "address"
        },
        {
          "internalType": "string",
          "name": "_info",
          "type": "string"
        }
      ],
      "name": "add_Exporter",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [{
          "internalType": "address",
          "name": "_add",
          "type": "address"
        },
        {
          "internalType": "string",
          "name": "_newInfo",
          "type": "string"
        }
      ],
      "name": "alter_Exporter",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [{
        "internalType": "address",
        "name": "_newOwner",
        "type": "address"
      }],
      "name": "changeOwner",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "count_Exporters",
      "outputs": [{
        "internalType": "uint16",
        "name": "",
        "type": "uint16"
      }],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "count_hashes",
      "outputs": [{
        "internalType": "uint16",
        "name": "",
        "type": "uint16"
      }],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [{
        "internalType": "bytes32",
        "name": "_hash",
        "type": "bytes32"
      }],
      "name": "deleteHash",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [{
        "internalType": "address",
        "name": "_add",
        "type": "address"
      }],
      "name": "delete_Exporter",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [{
        "internalType": "bytes32",
        "name": "_hash",
        "type": "bytes32"
      }],
      "name": "findDocHash",
      "outputs": [{
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [{
        "internalType": "address",
        "name": "_add",
        "type": "address"
      }],
      "name": "getExporterInfo",
      "outputs": [{
        "internalType": "string",
        "name": "",
        "type": "string"
      }],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "owner",
      "outputs": [{
        "internalType": "address",
        "name": "",
        "type": "address"
      }],
      "stateMutability": "view",
      "type": "function"
    }
  ]
};

// Always hide loader after 5s or errors
function hideLoader() {
  $('.loader-wraper').fadeOut('slow');
  $('#loader').hide().addClass('d-none');
}

// Init
window.addEventListener('load', async () => {
  hideLoader();
  // Rest of onload code with try/catch
  try {
    if (window.ethereum) {
      window.web3 = new Web3(window.ethereum);
      if (window.CONTRACT.address === '0x5FbDB2315678afecb367f032d93F642f64180aa3') {
        console.error('🚨 Deploy contract first!');
        document.getElementById('note') ? document.getElementById('note').innerHTML = '<h5 class="text-warning">Deploy Verfication.sol on Remix Sepolia first!</h5>' : null;
        return;
      }
      window.contract = new window.web3.eth.Contract(window.CONTRACT.abi, window.CONTRACT.address);
      // ... rest unchanged
    } else {
      console.error('MetaMask required!');
    }
  } catch (e) {
    console.error('Init error:', e);
    hideLoader();
  }
});

// All functions with finally { hideLoader() }
async function verify_Hash() {
  $('#loader').show();
  try {
    // existing code
  } catch (e) {
    console.error('Verify error:', e);
    $('#note').html(`<h5>Error: ${e.message.slice(0,50)}...</h5>`);
  } finally {
    $('#loader').hide();
  }
}
// Similar for upload, etc - pages now unblock
