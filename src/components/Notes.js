// how react query caching works
// - when a component mounts, react query checks if the data is in cache and if it's fresh (not stale)
// - if data is fresh, it serves from cache
// - if data is stale, it fetches new data in the background and updates the cache
// - if data is not in cache, it fetches data from server

// what is stale time in react query
// - stale time is the duration for which the cached data is considered fresh
// - after the stale time, the data is considered stale and will be refetched on next mount or window focus
// - default stale time is 0ms, meaning data is always stale
// - setting a longer stale time can reduce the number of network requests and improve performance
// - setting a shorter stale time can ensure that the data is always up-to-date
// - stale time can be set globally in the QueryClient or per query using the staleTime option

// refetchOnMount
// refetchOnWindowFocus

// polling in react query
// - polling is the process of fetching data at regular intervals
// - in react query, polling can be achieved using the refetchInterval option
// - refetchInterval specifies the interval (in ms) at which the data should be refetched
// - refetchIntervalInBackground specifies whether the data should be refetched in the background (when the window is not focused)
// - polling can be useful for real-time data or data that changes frequently
// - however, polling can also increase the number of network requests and impact performance
// - it's important to balance the need for up-to-date data with the performance impact of polling

// useQuery on click
// to achieve this, we can use the enabled option in the useQuery hook
// - enabled is a boolean that determines whether the query should be executed
// - when enabled is false, the query will not run
// - when enabled is true, the query will run
// - then we can use refetch function to manually trigger the query when needed (e.g., on button click)

// success and error callbacks in react query
// - useQuery hook provides onSuccess and onError callbacks
// - onSuccess is called when the query is successful and receives the data as an argument
// - onError is called when the query fails and receives the error as an argument
// - these callbacks can be used to perform side effects based on the query result
// - for example, we can show a success message when the query is successful or log an error when the query fails

// data transformation in react query
// - useQuery hook provides a select option that allows us to transform the data before it's returned
// - select is a function that receives the data as an argument and returns the transformed data
// - this can be useful for formatting or filtering the data before it's used in the component
// - for example, we can use select to extract specific fields from the data or to sort the data

// custom query hook
// - we can create a custom hook that wraps the useQuery hook to encapsulate the query logic
// - this can help to keep the component code clean and reusable
// - the custom hook can accept parameters (e.g., query key, query function, options) and return the query result
// - for example, we can create a useSuperHeroes hook that fetches the super heroes data and returns the query result
// - this custom hook can then be used in multiple components without duplicating the query logic

// query by id in react query
// - we can use dynamic query keys to fetch data by id
// - the query key can be an array that includes the id as a parameter
// - for example, we can use ['super-hero', heroId] as the query key to fetch a specific super hero by id
// - this allows react query to cache and manage the data for each id separately
// - we can create a custom hook (e.g., useSuperHeroData) that accepts the heroId as a parameter and returns the query result for that specific hero
// - this custom hook can then be used in a component that displays the details of a specific super hero based on the id from the URL

// parallel queries in react query
// - parallel queries allow us to fetch multiple pieces of data simultaneously
// - we can achieve this by calling multiple useQuery hooks in the same component

// dynamic parallel queries in react query
// - dynamic parallel queries allow us to fetch multiple pieces of data based on a dynamic list of parameters
// - we can achieve this using the useQueries hook, which accepts an array of query objects
// - each query object can have its own query key, query function, and options
// - for example, we can use useQueries to fetch data for multiple super heroes based on an array of heroIds
// - this allows us to dynamically fetch data for any number of heroes without hardcoding the queries

// dependent queries in react query
// - dependent queries allow us to fetch data that depends on the result of another query
// - we can achieve this by using the enabled option in the useQuery hook
// - the second query will only run when the first query has successfully fetched the required data
// - for example, we can fetch user data by email in the first query, and then use the user's channelId to fetch courses in the second query
// - the second query will have enabled set to true only when the channelId is available from the first query
// - this ensures that the second query does not run until the necessary data is available from the first query

// intial query data in react query
// - initial query data allows us to provide default data for a query before it fetches data from the server
// - we can achieve this using the initialData option in the useQuery hook
// - initialData can be a static value or a function that returns the initial data
// - this can be useful for providing a better user experience by showing some data immediately while the actual data is being fetched
// - for example, we can provide initial data for a super hero query by extracting the hero from a list of heroes that is already cached
// - this way, when navigating to a super hero detail page, we can show the hero's data immediately from the cache while fetching any additional details from the server

// paginated queries in react query
// - paginated queries allow us to fetch data in chunks or pages
// - we can achieve this by using the useQuery hook with a dynamic query key that includes the page number
// - we can also use the keepPreviousData option to retain the previous page's data while fetching the new page
// - this provides a smoother user experience by preventing flickering or empty states when navigating between pages
// - for example, we can fetch a list of colors with pagination by including the page number in the query key and using keepPreviousData to maintain the previous colors while loading the new ones

// infinite queries in react query
// - infinite queries allow us to fetch data in an infinite scrolling manner
// - we can achieve this using the useInfiniteQuery hook, which provides methods for fetching the next page of data
// - useInfiniteQuery requires a getNextPageParam function to determine the parameter for the next page based on the last page of data
// - this allows us to load more data as the user scrolls down, creating an infinite scrolling experience
// - for example, we can fetch a list of colors with infinite scrolling by using useInfiniteQuery and implementing a button or scroll event to fetch the next page of colors when needed 
// - this provides a seamless experience for users to explore large datasets without overwhelming them with too much data at once

// mutations in react query
// - mutations are used to create, update, or delete data on the server
// - we can achieve this using the useMutation hook, which provides methods for performing the mutation and handling its state
// - useMutation accepts a mutation function that performs the actual data modification (e.g., POST, PUT, DELETE requests)
// - useMutation also provides options for handling success and error states, such as onSuccess and onError callbacks
// - for example, we can use useMutation to add a new super hero by providing a mutation function that sends a POST request to the server
// - we can also use the onSuccess callback to invalidate the relevant queries (e.g., the list of super heroes) to ensure that the UI reflects the latest data after the mutation is successful
// - this allows us to manage server-side data modifications in a structured way while keeping the client-side state in sync with the server

// query invalidation in react query
// - query invalidation is the process of marking a query's data as stale, prompting it to be refetched the next time it's accessed
// - we can achieve this using the useQueryClient hook, which provides methods for interacting with the query cache
// - the queryClient.invalidateQueries method can be used to invalidate specific queries based on their query key
// - this is particularly useful after performing mutations to ensure that the UI reflects the most up-to-date data
// - for example, after adding a new super hero using a mutation, we can call queryClient.invalidateQueries(['super-heroes']) to invalidate the list of super heroes
// - this will cause the list to be refetched the next time it's accessed, ensuring that the newly added hero appears in the list
// - query invalidation helps maintain data consistency between the client and server by ensuring that stale data is updated as needed

// handling mutation response in react query
// - when performing mutations using the useMutation hook, we can handle the response from the server in the onSuccess callback
// - the onSuccess callback receives the response data as an argument, allowing us to perform actions based on the result of the mutation
// - for example, after adding a new super hero, we can use the response data to display a success message or update local state
// - we can also use the response data to optimistically update the UI before invalidating queries, providing a smoother user experience
// - handling the mutation response effectively allows us to manage side effects and ensure that the UI reflects the latest state after a mutation

// optimistic updates in react query
// - optimistic updates allow us to update the UI immediately after a mutation is initiated, before the server responds
// - this provides a more responsive user experience by reducing the perceived latency of the operation
// - we can achieve this using the onMutate callback in the useMutation hook
// - the onMutate callback is called before the mutation function is executed and can be used to update the query cache optimistically
// - we can also return a context object from onMutate that contains the previous state, which can be used for rollback in case of an error
// - in the onError callback, we can use the context to restore the previous state if the mutation fails
// - finally, in the onSettled callback, we can invalidate the relevant queries to ensure that the UI reflects the latest data from the server
// - optimistic updates help create a more fluid user experience by making the UI feel faster and more responsive
// - however, it's important to handle errors and rollbacks properly to maintain data consistency
// - for example, when adding a new super hero, we can optimistically add the hero to the list in the cache, and if the mutation fails, we can revert to the previous list of heroes
