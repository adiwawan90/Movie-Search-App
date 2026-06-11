import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import theme from "../theme";
import Skeleton from "./LoadingSkeleton";
import React from "react";

const Row = ({ style, children, ...otherProps }: { style?: StyleProp<ViewStyle>, otherProps?: any, children?: React.ReactNode }) => {
  return <View style={[styles.row, style]} {...otherProps} >{children}</View>;
};

const LoadingArticle = () => {
  return (
    <View style={styles.info}>
      <Row>
        <Skeleton width={80} height={120} />
        <View style={styles.infoContainer}>
          <Skeleton width={"90%"} height={24} />
          <Row style={styles.infoRow}>
            <Skeleton width={26} height={24} />
            <Skeleton width={"50%"} height={24} />
          </Row>
        </View>
      </Row >
    </View >
  );
};

const LoadingCard = () => {
  return (
    <View style={styles.container}>
      <LoadingArticle />
    </View>
  );
};

export default LoadingCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    marginHorizontal: theme.spacing.lg,
    marginVertical: theme.spacing.sm,
    padding: theme.spacing.md,
    ...theme.shadows.card,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  infoContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 8,
    paddingLeft: theme.spacing.lg
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  row: {
    flexDirection: 'row',
  },
});
