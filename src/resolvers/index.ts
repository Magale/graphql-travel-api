
import cityResolver from './cityResolver';
import weatherResolver from './weatherResolver';
import activityResolver from './activityResolver';

export default {
  Query: {
    ...cityResolver,
    ...weatherResolver,
    ...activityResolver
  }
};
