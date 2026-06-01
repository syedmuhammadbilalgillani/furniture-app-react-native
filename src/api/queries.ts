import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { mockApi } from '@/api/mock';
import type { ProductFilter } from '@/types';

export const queryKeys = {
  categories: ['categories'] as const,
  products: (filter?: ProductFilter) => ['products', filter ?? {}] as const,
  product: (id: string) => ['product', id] as const,
  relatedProducts: (id: string) => ['related-products', id] as const,
  quotes: ['quotes'] as const,
  orders: ['orders'] as const,
  order: (id: string) => ['order', id] as const,
};

export function useCategories() {
  return useQuery({ queryKey: queryKeys.categories, queryFn: mockApi.getCategories, staleTime: 1000 * 60 * 30 });
}

export function useProducts(filter?: ProductFilter) {
  return useQuery({ queryKey: queryKeys.products(filter), queryFn: () => mockApi.getProducts(filter), staleTime: 1000 * 60 * 5 });
}

export function useProduct(id: string) {
  return useQuery({ queryKey: queryKeys.product(id), queryFn: () => mockApi.getProduct(id) });
}

export function useRelatedProducts(id: string) {
  return useQuery({ queryKey: queryKeys.relatedProducts(id), queryFn: () => mockApi.getRelatedProducts(id) });
}

export function useQuotes() {
  return useQuery({ queryKey: queryKeys.quotes, queryFn: mockApi.getQuotes });
}

export function useOrders() {
  return useQuery({ queryKey: queryKeys.orders, queryFn: mockApi.getOrders });
}

export function useOrder(id: string) {
  return useQuery({ queryKey: queryKeys.order(id), queryFn: () => mockApi.getOrder(id) });
}

export function useSubmitCustomOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: mockApi.submitCustomOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.quotes });
    },
  });
}
