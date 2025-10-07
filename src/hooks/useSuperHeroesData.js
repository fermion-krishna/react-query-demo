import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const fetchSuperHeros = () => {
  return axios.get('http://localhost:4000/superheroes');
};

const addSuperHero = (hero) => {
  return axios.post('http://localhost:4000/superheroes', hero);
};

const deleteSuperHero = (heroId) => {
  return axios.delete(`http://localhost:4000/superheroes/${heroId}`);
};

const updateSuperHero = (hero) => {
  return axios.put(`http://localhost:4000/superheroes/${hero.id}`, hero);
}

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

export const useDeleteSuperHeroData = (heroId) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: () => deleteSuperHero(heroId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['super-heros'] });
      navigate('/rq-super-heroes');
    },
  });
}

export const useUpdateSuperHeroData = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateSuperHero,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['super-hero'] });
    }
  })
}