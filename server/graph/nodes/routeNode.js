const routeNode = (state) => {
  return state.intent ? "analysis" : "response";
};

export default routeNode;