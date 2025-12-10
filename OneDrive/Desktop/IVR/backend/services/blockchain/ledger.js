const crypto = require('crypto');
const logger = require('../../config/logger');

/**
 * Blockchain Ledger Service
 * Simple implementation for complaint transparency
 */
class BlockchainLedger {
  constructor() {
    this.enabled = process.env.BLOCKCHAIN_ENABLED === 'true';
    this.chain = [];
    
    if (this.enabled) {
      // Create genesis block
      this.createBlock(0, '0');
      logger.info('Blockchain ledger initialized');
    } else {
      logger.info('Blockchain ledger disabled');
    }
  }

  /**
   * Create a new block
   */
  createBlock(index, previousHash, data = {}) {
    const block = {
      index: index,
      timestamp: Date.now(),
      data: data,
      previousHash: previousHash,
      hash: '',
    };

    block.hash = this.calculateHash(block);
    this.chain.push(block);
    return block;
  }

  /**
   * Calculate hash for a block
   */
  calculateHash(block) {
    const data = block.index + block.timestamp + JSON.stringify(block.data) + block.previousHash;
    return crypto.createHash('sha256').update(data).digest('hex');
  }

  /**
   * Add complaint to blockchain
   */
  addComplaint(complaintData) {
    if (!this.enabled) {
      return null;
    }

    const previousBlock = this.getLatestBlock();
    const newBlock = this.createBlock(
      previousBlock.index + 1,
      previousBlock.hash,
      {
        complaintId: complaintData.complaintId,
        citizenId: complaintData.citizenId,
        category: complaintData.category,
        status: complaintData.status,
        timestamp: complaintData.createdAt,
      }
    );

    logger.info(`Complaint ${complaintData.complaintId} added to blockchain`);
    return newBlock.hash;
  }

  /**
   * Update complaint status on blockchain
   */
  updateComplaintStatus(complaintId, status, updatedBy) {
    if (!this.enabled) {
      return null;
    }

    const previousBlock = this.getLatestBlock();
    const newBlock = this.createBlock(
      previousBlock.index + 1,
      previousBlock.hash,
      {
        complaintId: complaintId,
        status: status,
        updatedBy: updatedBy,
        action: 'status_update',
        timestamp: Date.now(),
      }
    );

    logger.info(`Complaint ${complaintId} status updated on blockchain`);
    return newBlock.hash;
  }

  /**
   * Get latest block
   */
  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  /**
   * Verify blockchain integrity
   */
  verifyChain() {
    if (!this.enabled) {
      return true;
    }

    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      // Verify hash
      if (currentBlock.hash !== this.calculateHash(currentBlock)) {
        logger.error(`Block ${i} has been tampered with`);
        return false;
      }

      // Verify link to previous block
      if (currentBlock.previousHash !== previousBlock.hash) {
        logger.error(`Block ${i} has invalid previous hash`);
        return false;
      }
    }

    return true;
  }

  /**
   * Get complaint history from blockchain
   */
  getComplaintHistory(complaintId) {
    if (!this.enabled) {
      return [];
    }

    return this.chain.filter(block => 
      block.data.complaintId === complaintId
    );
  }

  /**
   * Get blockchain stats
   */
  getStats() {
    return {
      enabled: this.enabled,
      blockCount: this.chain.length,
      isValid: this.verifyChain(),
    };
  }
}

module.exports = new BlockchainLedger();
