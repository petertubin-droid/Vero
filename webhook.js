// api/webhook.js - Vercel Serverless Function
module.exports = async (req, res) => {
  const wallets = {
    btc: 'bc1qtrvy86qsexurw75efu6xv92jalsecdn22xukjr',
    eth: '0x7Dd7E8ffEcCB07D4e4f5A2551A58609EA8191414',
    sol: '2XYfitYwVkpLgJ4yjV2EFtAVqWJMCHWuemSgwynaKEf2',
    xrp: 'rHYiuf8w3ca6VeA9afF7gNor2dSa43BthH',
    trx: 'TL7HJSCycVYbJVrMJQBGhWJJeNGfJ8rDaw'
  };

  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const results = {};
    
    // Check BTC
    try {
      const btcRes = await fetch(`https://api.blockchair.com/bitcoin/dashboards/address/${wallets.btc}`);
      const btcData = await btcRes.json();
      results.btc = btcData.data[wallets.btc]?.address?.balance ? btcData.data[wallets.btc].address.balance / 1e8 : 0;
    } catch (e) { results.btc = 0; }
    
    // Check ETH
    try {
      const ethRes = await fetch(`https://api.blockchair.com/ethereum/dashboards/address/${wallets.eth}`);
      const ethData = await ethRes.json();
      results.eth = ethData.data[wallets.eth]?.address?.balance ? ethData.data[wallets.eth].address.balance / 1e18 : 0;
    } catch (e) { results.eth = 0; }

    res.status(200).json({
      success: true,
      balances: results,
      wallets: wallets,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
