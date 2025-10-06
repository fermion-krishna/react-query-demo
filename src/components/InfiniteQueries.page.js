import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios"
import { Fragment } from "react";

const fetchColors = ({ pageParam = 1 }) => {
    return axios.get(`http://localhost:4000/colors?_page=${pageParam}&_per_page=2`);
};

export const InfiniteQueriesPage = () => {
    const { data, isLoading, isError, error, fetchNextPage, hasNextPage, isFetching, isFetchingNextPage } = useInfiniteQuery({
        queryKey: ['colors'],
        queryFn: fetchColors,
        getNextPageParam: (_lastPage, pages) => {
            if (pages?.length) {
                if (pages.length < pages[0]?.data?.pages) {
                    return pages.length + 1;
                } else {
                    return undefined;
                }
            }
        }
    });

    if (isLoading) {
        return <h2>Loading...</h2>
    }

    if (isError) {
        return <h2>{error.message}</h2>
    }

    return (
        <>
            <div>
                {data?.pages?.map((group, i) => (
                    <Fragment key={i}>
                        {group?.data?.data?.map(color => (
                            <h2 key={color.id}>
                                {color.id}. {color.label}
                            </h2>
                        ))}
                    </Fragment>
                ))}
            </div>
            <div>
                <button
                    onClick={fetchNextPage}
                    disabled={!hasNextPage}
                >
                    Load More
                </button>
                <div>{isFetching && isFetchingNextPage ? <h5>Loading...</h5> : null}</div>
            </div>
        </>
    )
}
