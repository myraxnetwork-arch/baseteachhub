export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-gray-900 dark:to-gray-800">
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              BaseTeachHub
            </h1>
            <a
              href="https://base.org"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Visit Base
            </a>
          </div>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="space-y-6">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white">
            Learn Web3 on <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Base</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Your gateway to understanding blockchain technology and building on Base -
            the secure, low-cost Ethereum L2 blockchain built by Coinbase
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <a
              href="#getting-started"
              className="px-8 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all hover:scale-105 font-medium"
            >
              Start Learning
            </a>
            <a
              href="#ecosystem"
              className="px-8 py-3 rounded-lg border-2 border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800 transition-all font-medium"
            >
              Explore Ecosystem
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12 border border-gray-200 dark:border-gray-700">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            What is Base?
          </h3>
          <div className="space-y-4 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
            <p>
              Base is an Ethereum Layer 2 (L2) blockchain that offers a secure, low-cost, and developer-friendly
              environment for building decentralized applications. Built by Coinbase, Base leverages Optimism&apos;s
              OP Stack to provide seamless Ethereum compatibility.
            </p>
            <div className="grid md:grid-cols-3 gap-6 pt-6">
              <div className="p-6 rounded-lg bg-blue-50 dark:bg-gray-700 border border-blue-100 dark:border-gray-600">
                <div className="text-3xl mb-3">⚡</div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Low Fees</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Transaction costs that are a fraction of Ethereum mainnet
                </p>
              </div>
              <div className="p-6 rounded-lg bg-cyan-50 dark:bg-gray-700 border border-cyan-100 dark:border-gray-600">
                <div className="text-3xl mb-3">🔒</div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Secure</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Backed by Ethereum&apos;s security and Coinbase&apos;s infrastructure
                </p>
              </div>
              <div className="p-6 rounded-lg bg-blue-50 dark:bg-gray-700 border border-blue-100 dark:border-gray-600">
                <div className="text-3xl mb-3">🚀</div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Fast</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Near-instant transaction confirmation times
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="getting-started" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Getting Started with Base
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                1
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Set Up Your Wallet
                </h4>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Install a Web3 wallet like MetaMask, Coinbase Wallet, or Rainbow. Add the Base network to your wallet.
                </p>
                <a
                  href="https://bridge.base.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium inline-flex items-center"
                >
                  Bridge to Base →
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                2
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Get Test ETH
                </h4>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  For developers, use the Base Sepolia testnet to experiment without spending real money.
                </p>
                <a
                  href="https://docs.base.org/tools/network-faucets"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium inline-flex items-center"
                >
                  Get Testnet ETH →
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                3
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Learn the Basics
                </h4>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Understand blockchain fundamentals, smart contracts, and how Layer 2 solutions work.
                </p>
                <a
                  href="https://docs.base.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium inline-flex items-center"
                >
                  Read Documentation →
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                4
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Start Building
                </h4>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Deploy your first smart contract or interact with existing dApps on Base.
                </p>
                <a
                  href="https://base.org/ecosystem"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium inline-flex items-center"
                >
                  Explore dApps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="ecosystem" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Key Concepts to Learn
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 border border-blue-100 dark:border-gray-600">
            <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Smart Contracts</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Self-executing programs on the blockchain that automatically enforce agreements and enable trustless transactions.
            </p>
          </div>
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 border border-cyan-100 dark:border-gray-600">
            <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">DeFi</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Decentralized Finance - financial services like lending, borrowing, and trading without intermediaries.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 border border-blue-100 dark:border-gray-600">
            <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">NFTs</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Non-Fungible Tokens - unique digital assets representing ownership of art, collectibles, and more.
            </p>
          </div>
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 border border-cyan-100 dark:border-gray-600">
            <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Layer 2</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Solutions built on top of Ethereum to improve scalability and reduce transaction costs while maintaining security.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 border border-blue-100 dark:border-gray-600">
            <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Gas Fees</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Transaction costs paid to validators for processing and securing your blockchain transactions.
            </p>
          </div>
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 border border-cyan-100 dark:border-gray-600">
            <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Web3 Wallets</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Digital wallets that store your cryptocurrencies and enable interaction with blockchain applications.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Start Your Web3 Journey?</h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join the growing Base ecosystem and build the future of decentralized applications
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://docs.base.org"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-lg bg-white text-blue-600 hover:bg-gray-100 transition-all font-medium"
            >
              View Documentation
            </a>
            <a
              href="https://github.com/base-org"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-lg border-2 border-white text-white hover:bg-white/10 transition-all font-medium"
            >
              GitHub Repositories
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 dark:border-gray-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h5 className="font-bold text-gray-900 dark:text-white mb-4">BaseTeachHub</h5>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Your educational resource for learning Web3 and building on Base blockchain.
              </p>
            </div>
            <div>
              <h5 className="font-bold text-gray-900 dark:text-white mb-4">Resources</h5>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="https://docs.base.org" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="https://base.org/ecosystem" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                    Ecosystem
                  </a>
                </li>
                <li>
                  <a href="https://bridge.base.org" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                    Bridge
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-gray-900 dark:text-white mb-4">Community</h5>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="https://discord.gg/buildonbase" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                    Discord
                  </a>
                </li>
                <li>
                  <a href="https://twitter.com/base" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="https://github.com/base-org" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 text-center text-sm text-gray-600 dark:text-gray-400">
            <p>Built for the Base community. Not affiliated with Coinbase or Base.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
