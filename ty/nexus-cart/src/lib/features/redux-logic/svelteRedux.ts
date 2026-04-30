import { get, readable, type Readable } from 'svelte/store';
import type { Store, AnyAction } from 'redux';

export function useRedux<TState, TSelected>(
	reduxStore: Store<TState, AnyAction>,
	selector: (state: TState) => TSelected
): Readable<TSelected> {
	return readable(selector(reduxStore.getState()), (set) => {
		const unsubscribe = reduxStore.subscribe(() => {
			set(selector(reduxStore.getState()));
		});
		return unsubscribe;
	});
}

export function useDispatch<TState, TAction extends AnyAction>(
	reduxStore: Store<TState, TAction>
): (action: TAction) => TAction {
	return (action) => reduxStore.dispatch(action);
}