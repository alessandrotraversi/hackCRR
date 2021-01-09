export function isBpLg (state) {
  return state.windowWidth >= state.bpLg
}

export function isBpMdLg (state) {
  return state.windowWidth <= state.bpMdLg
}

export function isBpMdSm (state) {
  return state.windowWidth <= state.bpMdSm
}

export function isBpSm (state) {
  return state.windowWidth <= state.bpSm
}
