import { createStore } from 'vuex';

export default createStore({
  state: {
    workspace: 0
  },
  mutations: {
    setWorkspace(state, { workspace }) {
      state.workspace = workspace;
    }
  }
});
