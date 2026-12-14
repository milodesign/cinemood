import { HTTP_STATUS } from '../constants/httpStatus.js';

export const createRecommendationController = ({ recommendationService }) => {
  const recommend = async (req, res) => {
    const recommendation = await recommendationService.recommend(req.query.emotion);
    res.status(HTTP_STATUS.OK).json(recommendation);
  };

  return { recommend };
};
