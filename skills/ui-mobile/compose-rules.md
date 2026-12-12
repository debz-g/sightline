# Jetpack Compose rules (from ui-ux-pro-max, MIT)

Source: nextlevelbuilder/ui-ux-pro-max-skill `data/stacks/jetpack-compose.csv`, converted to markdown. Bedrock and the project's AGENTS.md win on any conflict.


## Composable

- **Pure UI composables** (High): Composable functions should only render UI. Do: Accept state and callbacks. Don't: Calling usecase/repo. Good: `Pure UI composable`. Bad: `Business logic in UI`.
- **Small composables** (Medium): Each composable has single responsibility. Do: Split into components. Don't: Huge composable. Good: `Reusable UI`. Bad: `Monolithic UI`.
- **Stateless by default** (High): Prefer stateless composables. Do: Hoist state. Don't: Local mutable state. Good: `Stateless UI`. Bad: `Hidden state`.

## State

- **Single source of truth** (High): UI state comes from one source. Do: StateFlow from VM. Don't: Multiple states. Good: `Unified UiState`. Bad: `Scattered state`.
- **Model UI State** (High): Use sealed interface/data class. Do: UiState.Loading. Don't: Boolean flags. Good: `Explicit state`. Bad: `Flag hell`.
- **remember only UI state** (High): remember for UI-only state. Do: Scroll, animation. Don't: Business state. Good: `Correct remember`. Bad: `Misuse remember`.
- **rememberSaveable** (High): Persist state across config. Do: rememberSaveable. Don't: remember. Good: `State survives`. Bad: `State lost`.
- **derivedStateOf** (Medium): Optimize recomposition. Do: derivedStateOf. Don't: Recompute always. Good: `Optimized`. Bad: `Jank`.

## SideEffect

- **LaunchedEffect keys** (High): Use correct keys. Do: LaunchedEffect(id). Don't: LaunchedEffect(Unit). Good: `Scoped effect`. Bad: `Infinite loop`.
- **rememberUpdatedState** (Medium): Avoid stale lambdas. Do: rememberUpdatedState. Don't: Capture directly. Good: `Safe callback`. Bad: `Stale state`.
- **DisposableEffect** (High): Clean up resources. Do: onDispose. Don't: No cleanup. Good: `No leak`. Bad: `Memory leak`.

## Architecture

- **Unidirectional data flow** (High): UI → VM → State. Do: onEvent. Don't: Two-way binding. Good: `Predictable flow`. Bad: `Hard debug`.
- **No business logic in UI** (High): Logic belongs to VM. Do: Collect state. Don't: Call repo. Good: `Clean UI`. Bad: `Fat UI`.
- **Expose immutable state** (High): Expose StateFlow. Do: asStateFlow. Don't: Mutable exposed. Good: `Safe API`. Bad: `State mutation`.

## Lifecycle

- **Lifecycle-aware collect** (High): Use collectAsStateWithLifecycle. Do: Lifecycle aware. Don't: collectAsState. Good: `No leak`. Bad: `Leak`.

## Navigation

- **Event-based navigation** (High): VM emits navigation event. Do: VM: Channel + receiveAsFlow(), V: Collect with Dispatchers.Main.immediate. Don't: Nav in UI. Good: `Decoupled nav`. Bad: `Using State / SharedFlow for navigation -> event is replayed and navigation fires again (StateFlow)`.
- **Typed routes** (Medium): Use sealed routes. Do: sealed class Route. Don't: String routes. Good: `Type-safe`. Bad: `Runtime crash`.

## Performance

- **Stable parameters** (High): Prefer immutable/stable params. Do: @Immutable. Don't: Mutable params. Good: `Stable recomposition`. Bad: `Extra recomposition`.
- **Use key in Lazy** (High): Provide stable keys. Do: key=id. Don't: No key. Good: `Stable list`. Bad: `Item jump`.
- **Avoid heavy work** (High): No heavy computation in UI. Do: Precompute in VM. Don't: Compute in UI. Good: `Smooth UI`. Bad: `Jank`.
- **Remember expensive objects** (Medium): remember heavy objects. Do: remember. Don't: Recreate each recomposition. Good: `Efficient`. Bad: `Wasteful`.

## Theming

- **Design system** (High): Centralized theme. Do: Material3 tokens. Don't: Hardcoded values. Good: `Consistent UI`. Bad: `Inconsistent`.
- **Dark mode support** (Medium): Theme-based colors. Do: colorScheme. Don't: Fixed color. Good: `Adaptive UI`. Bad: `Broken dark`.

## Layout

- **Prefer Modifier over extra layouts** (High): Use Modifier to adjust layout instead of adding wrapper composables. Do: Use Modifier.padding(). Don't: Wrap content with extra Box. Good: `Padding via modifier`. Bad: `Box just for padding`.
- **Avoid deep layout nesting** (High): Deep layout trees increase measure & layout cost. Do: Keep layout flat. Don't: Box ? Column ? Box ? Row. Good: `Flat hierarchy`. Bad: `Deep nested tree`.
- **Use Row/Column for linear layout** (High): Linear layouts are simpler and more performant. Do: Use Row / Column. Don't: Custom layout for simple cases. Good: `Row/Column usage`. Bad: `Over-engineered layout`.
- **Use Box only for overlapping content** (Medium): Box should be used only when children overlap. Do: Stack elements. Don't: Use Box as Column. Good: `Proper overlay`. Bad: `Misused Box`.
- **Prefer LazyColumn over Column scroll** (High): Lazy layouts are virtualized and efficient. Do: LazyColumn. Don't: Column.verticalScroll(). Good: `Lazy list`. Bad: `Scrollable Column`.
- **Avoid nested scroll containers** (High): Nested scrolling causes UX & performance issues. Do: Single scroll container. Don't: Scroll inside scroll. Good: `One scroll per screen`. Bad: `Nested scroll`.
- **Avoid fillMaxSize by default** (Medium): fillMaxSize may break parent constraints. Do: Use exact size. Don't: Fill max everywhere. Good: `Constraint-aware size`. Bad: `Overfilled layout`.
- **Avoid intrinsic size unless necessary** (High): Intrinsic measurement is expensive. Do: Explicit sizing. Don't: IntrinsicSize.Min. Good: `Predictable layout`. Bad: `Expensive measure`.
- **Use Arrangement and Alignment APIs** (High): Declare layout intent explicitly. Do: Use Arrangement / Alignment. Don't: Manual spacing hacks. Good: `Declarative spacing`. Bad: `Magic spacing`.
- **Extract reusable layout patterns** (High): Repeated layouts should be shared. Do: Create layout composable. Don't: Copy-paste layouts. Good: `Reusable scaffold`. Bad: `Duplicated layout`.

## Theming

- **No hardcoded text style** (Medium): Use typography. Do: MaterialTheme.typography. Don't: Hardcode sp. Good: `Scalable`. Bad: `Inconsistent`.

## Testing

- **Stateless UI testing** (High): Composable easy to test. Do: Pass state. Don't: Hidden state. Good: `Testable`. Bad: `Hard test`.
- **Use testTag** (Medium): Stable UI selectors. Do: Modifier.testTag. Don't: Find by text. Good: `Stable tests`. Bad: `Flaky tests`.

## Preview

- **Multiple previews** (Low): Preview multiple states. Do: @Preview. Don't: Single preview. Good: `Better dev UX`. Bad: `Misleading`.

## DI

- **Inject VM via Hilt** (High): Use hiltViewModel. Do: @HiltViewModel. Don't: Manual VM. Good: `Clean DI`. Bad: `Coupling`.
- **No DI in UI** (High): Inject in VM. Do: Constructor inject. Don't: Inject composable. Good: `Proper scope`. Bad: `Wrong scope`.

## Accessibility

- **Content description** (Medium): Accessible UI. Do: contentDescription. Don't: Ignore a11y. Good: `Inclusive`. Bad: `A11y fail`.
- **Semantics** (Medium): Use semantics API. Do: Modifier.semantics. Don't: None. Good: `Testable a11y`. Bad: `Invisible`.

## Animation

- **Compose animation APIs** (Medium): Use animate*AsState. Do: AnimatedVisibility. Don't: Manual anim. Good: `Smooth`. Bad: `Jank`.
- **Avoid animation logic in VM** (Low): Animation is UI concern. Do: Animate in UI. Don't: Animate in VM. Good: `Correct layering`. Bad: `Mixed concern`.

## Modularization

- **Feature-based UI modules** (High): UI per feature. Do: :feature:ui. Don't: God module. Good: `Scalable`. Bad: `Tight coupling`.
- **Public UI contracts** (Medium): Expose minimal UI API. Do: Interface/Route. Don't: Expose impl. Good: `Encapsulated`. Bad: `Leaky module`.

## State

- **Snapshot state only** (Medium): Use Compose state. Do: mutableStateOf. Don't: Custom observable. Good: `Compose aware`. Bad: `Buggy UI`.
- **Avoid mutable collections** (High): Immutable list/map. Do: PersistentList. Don't: MutableList. Good: `Stable UI`. Bad: `Silent bug`.

## Lifecycle

- **RememberCoroutineScope usage** (Medium): Only for UI jobs. Do: UI coroutine. Don't: Long jobs. Good: `Scoped job`. Bad: `Leak`.

## Interop

- **Interop View carefully** (Low): Use AndroidView. Do: Isolated usage. Don't: Mix everywhere. Good: `Safe interop`. Bad: `Messy UI`.
- **Avoid legacy patterns** (Medium): No LiveData in UI. Do: StateFlow. Don't: LiveData. Good: `Modern stack`. Bad: `Legacy debt`.

## Debug

- **Use layout inspector** (Low): Inspect recomposition. Do: Tools. Don't: Blind debug. Good: `Fast debug`. Bad: `Guessing`.
- **Enable recomposition counts** (Low): Track recomposition. Do: Debug flags. Don't: Ignore. Good: `Performance aware`. Bad: `Hidden jank`.
