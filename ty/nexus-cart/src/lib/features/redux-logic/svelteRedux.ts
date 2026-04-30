import type { Store, UnknownAction } from 'redux';

export function useRedux<TState, TSelected>(
    reduxStore: Store<TState, UnknownAction>,
    selector: (state: TState) => TSelected
) {
    let state = $state(selector(reduxStore.getState()));

    reduxStore.subscribe(() => {
        state = selector(reduxStore.getState());
    });

    return {
        get current() { return state; }
    };
}

export function useDispatch<TState, TAction extends UnknownAction>(
    reduxStore: Store<TState, TAction>
): (action: TAction) => TAction {
    return (action) => reduxStore.dispatch(action);
}
