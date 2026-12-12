const clarificationNode = async (state) => {
  return {
    finalResponse: {
      success: false,
      clarificationNeeded: true,
      message: state.intent.clarificationQuestion
    }
  };
};

export default clarificationNode;