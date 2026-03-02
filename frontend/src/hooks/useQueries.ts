import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { DetectionRecord } from '../backend';

export function useDetectionHistory() {
    const { actor, isFetching } = useActor();

    return useQuery<DetectionRecord[]>({
        queryKey: ['detectionHistory'],
        queryFn: async () => {
            if (!actor) return [];
            const history = await actor.getDetectionHistory();
            // Return in reverse chronological order (newest first)
            return [...history].reverse();
        },
        enabled: !!actor && !isFetching,
    });
}

export function useDetectDisease() {
    const { actor } = useActor();
    const queryClient = useQueryClient();

    return useMutation<DetectionRecord, Error, Uint8Array>({
        mutationFn: async (imageData: Uint8Array) => {
            if (!actor) throw new Error('Actor not initialized');
            return actor.detectDisease(imageData);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['detectionHistory'] });
        },
    });
}

export function useClearHistory() {
    const { actor } = useActor();
    const queryClient = useQueryClient();

    return useMutation<void, Error, void>({
        mutationFn: async () => {
            if (!actor) throw new Error('Actor not initialized');
            return actor.clearHistory();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['detectionHistory'] });
        },
    });
}
