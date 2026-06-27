/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Router } from 'express';
import { 
  getPortfolios, 
  getPortfolioById, 
  createPortfolio, 
  updatePortfolio, 
  deletePortfolio 
} from '../controllers/portfolioController.js';
import { validatePortfolio } from '../middlewares/validation.js';

const router = Router();

router.route('/')
  .get(getPortfolios)
  .post(validatePortfolio, createPortfolio);

router.route('/:id')
  .get(getPortfolioById)
  .put(updatePortfolio)
  .delete(deletePortfolio);

export default router;
