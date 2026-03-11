import { useMastraClient } from '@mastra/react';
import { useQuery } from '@tanstack/react-query';
import type {
  GetMetricAggregateArgs,
  GetMetricBreakdownArgs,
  GetMetricTimeSeriesArgs,
  GetMetricPercentilesArgs,
  ListLogsArgs,
  ListScoresArgs,
  ListFeedbackArgs,
  GetEntityNamesArgs,
} from '@mastra/core/storage';

export const useMetricNames = () => {
  const client = useMastraClient();
  return useQuery({
    queryKey: ['metric-names'],
    queryFn: () => client.getMetricNames(),
  });
};

export const useEntityTypes = () => {
  const client = useMastraClient();
  return useQuery({
    queryKey: ['entity-types'],
    queryFn: () => client.getEntityTypes(),
  });
};

export const useEntityNames = (args: GetEntityNamesArgs = {}) => {
  const client = useMastraClient();
  return useQuery({
    queryKey: ['entity-names', args],
    queryFn: () => client.getEntityNames(args),
  });
};

export const useEnvironments = () => {
  const client = useMastraClient();
  return useQuery({
    queryKey: ['environments'],
    queryFn: () => client.getEnvironments(),
  });
};

export const useServiceNames = () => {
  const client = useMastraClient();
  return useQuery({
    queryKey: ['service-names'],
    queryFn: () => client.getServiceNames(),
  });
};

export const useMetricAggregate = (args: GetMetricAggregateArgs) => {
  const client = useMastraClient();
  return useQuery({
    queryKey: ['metric-aggregate', args],
    queryFn: () => client.getMetricAggregate(args),
  });
};

export const useMetricBreakdown = (args: GetMetricBreakdownArgs) => {
  const client = useMastraClient();
  return useQuery({
    queryKey: ['metric-breakdown', args],
    queryFn: () => client.getMetricBreakdown(args),
  });
};

export const useMetricTimeSeries = (args: GetMetricTimeSeriesArgs) => {
  const client = useMastraClient();
  return useQuery({
    queryKey: ['metric-timeseries', args],
    queryFn: () => client.getMetricTimeSeries(args),
  });
};

export const useMetricPercentiles = (args: GetMetricPercentilesArgs) => {
  const client = useMastraClient();
  return useQuery({
    queryKey: ['metric-percentiles', args],
    queryFn: () => client.getMetricPercentiles(args),
  });
};

export const useObsLogs = (args: ListLogsArgs = {}) => {
  const client = useMastraClient();
  return useQuery({
    queryKey: ['obs-logs', args],
    queryFn: () => client.listObsLogs(args),
  });
};

export const useObsScores = (args: ListScoresArgs = {}) => {
  const client = useMastraClient();
  return useQuery({
    queryKey: ['obs-scores', args],
    queryFn: () => client.listObsScores(args),
  });
};

export const useObsFeedback = (args: ListFeedbackArgs = {}) => {
  const client = useMastraClient();
  return useQuery({
    queryKey: ['obs-feedback', args],
    queryFn: () => client.listFeedback(args),
  });
};
