/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Router } from 'express';
import { getTestimonials } from '../controllers/testimonialController.js';

const router = Router();

router.get('/', getTestimonials);

export default router;
