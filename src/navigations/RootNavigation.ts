import { createNavigationContainerRef } from '@react-navigation/native';
import { StackActions } from '@react-navigation/native';
import { NavigationState, PartialState } from '@react-navigation/native';
import { NavStackParams } from './appNavigation.type';

// export const navigationRef = createNavigationContainerRef();
export const navigationRef = createNavigationContainerRef<NavStackParams>();

export function navigate(name: keyof NavStackParams, params?: object): void {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params as never);
  }
}

export function replace(name: string, params?: object): void {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(StackActions.replace(name, params));
  }
}

export function goBack(): void {
  if (navigationRef.isReady()) {
    navigationRef.goBack();
  }
}

type ResetRoute = { name: string; params?: object };

export function navigateAndReset(response: {
  index: number;
  routes: ResetRoute[];
}): void {
  if (navigationRef.isReady()) {
    navigationRef.reset(response as PartialState<NavigationState>);
  }
}

export function navigationpop(count?: number): void {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(StackActions.pop(count));
  }
}

export function navigationpopTo(name: string): void {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(StackActions.popTo(name));
  }
}
export function navigationPush(routeName: string, params?: object): void {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(StackActions.push(routeName, params));
  }
}
