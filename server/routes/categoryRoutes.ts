/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Router } from 'express';
import { getCategories } from '../controllers/categoryController.js';

const router = Router();

router.get('/', getCategories);

export default router;
