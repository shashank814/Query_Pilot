import getVectorStore from "../../config/vectorStore.js";

const deleteUserVectors = async (userId) => {
  const vectorStore = getVectorStore();

  await vectorStore.delete({
    filter: {
      userId: String(userId)
    }
  });

  return true;
};

export default deleteUserVectors;