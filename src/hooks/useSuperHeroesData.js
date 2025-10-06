import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const fetchSuperHeros = () => {
  return axios.get('http://localhost:4000/superheroes');
};

const addSuperHero = (hero) => {
  return axios.post('http://localhost:4000/superheroes', hero);
};

export const useSuperHeroesData = () => useQuery({ 
    queryKey: ['super-heros'], 
    queryFn: fetchSuperHeros,
    // select: (data) => {
    //   const superHeroNames = data.data.map(hero => hero.name);
    //   return superHeroNames;
    // }
});

export const useAddSuperHeroData = () => {
  // const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addSuperHero,
    // onSuccess: (data) => {
    //   // queryClient.invalidateQueries({ queryKey: ['super-heros'] });
    //   queryClient.setQueryData(['super-heros'], (oldQueryData) => {
    //     return {
    //       ...oldQueryData,
    //       data: [...oldQueryData.data, data.data]
    //     }
    //   });
    // },

    // onMutate: async (newHero) => {
    //   await queryClient.cancelQueries({ queryKey: ['super-heros'] });
    //   const previousHeroData = queryClient.getQueryData(['super-heros']);

    //   queryClient.setQueryData([['super-heros'], (oldQueryData) => {
    //     return {
    //       ...oldQueryData,
    //       data: [...oldQueryData.data, { id: oldQueryData?.data?.length + 1, ...newHero }]
    //     }
    //   }]);

    //   return { previousHeroData };
    // },
    // onError: (_error, _hero, context) => {
    //   queryClient.setQueryData(['super-heros'], context.previousHeroData);
    // },
    // onSettled: () => {
    //   queryClient.invalidateQueries({ queryKey: ['super-heros'] });
    // },

    onMutate: async (newHero, context) => {

      // Cancel any outgoing refetches
      // (so they don't overwrite our optimistic update)
      await context.client.cancelQueries({ queryKey: ['super-heros'] });
      
      // Snapshot the previous value
      const previousHeroData = context.client.getQueryData(['super-heros']);

     // Optimistically update to the new value
      context.client.setQueryData(['super-heros'], (oldQueryData) => ({
        ...oldQueryData,
        data: [...oldQueryData.data, { id: oldQueryData?.data?.length + 1, ...newHero }]
      }));

      // Return a result with the snapshotted value
      return { previousHeroData };
    },

    // If the mutation fails,
    // use the result returned from onMutate to roll back
    onError: (_err, _hero, onMutateResult, context) => {
      context.client.setQueryData(['super-heros'], onMutateResult.previousHeroData);
    },

    // Always refetch after error or success:
    onSettled: (_data, _error, _variables, _onMutateResult, context) =>
      context.client.invalidateQueries({ queryKey: ['super-heros'] }),
    })
}