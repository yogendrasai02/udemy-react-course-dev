import type { Friend } from "@/types/Friend";
import {
  Avatar,
  Button,
  Card,
  Flex,
  Heading,
  Icon,
  Stack,
  Text,
} from "@chakra-ui/react";
import { PencilIcon, X } from "lucide-react";
import React from "react";

type FriendExpenseCardProps = {
  friendDetail: Friend;
  modifyBillSplitForFriendId: string | null;
  setModifyBillSplitForFriendId: React.Dispatch<
    React.SetStateAction<string | null>
  >;
};

const FriendExpenseCard: React.FC<FriendExpenseCardProps> = ({
  friendDetail,
  modifyBillSplitForFriendId,
  setModifyBillSplitForFriendId,
}) => {
  const isModifyingCurrentFriend =
    friendDetail.id === modifyBillSplitForFriendId;
  const haveIPaid = friendDetail.billSplit.paidBy === "me";
  const noExpensesYet =
    friendDetail.billSplit.myExpense === 0 &&
    friendDetail.billSplit.friendExpense === 0;
  let expenseText = "";
  if (noExpensesYet) {
    expenseText = "No expenses yet";
  } else if (haveIPaid) {
    expenseText = `Owes you $${friendDetail.billSplit.friendExpense}`;
  } else {
    expenseText = `You owe $${friendDetail.billSplit.myExpense}`;
  }
  return (
    <Card.Root
      variant={isModifyingCurrentFriend ? "elevated" : undefined}
      {...(isModifyingCurrentFriend
        ? {}
        : {
            borderWidth: 0,
            boxShadow: "none",
          })}
    >
      <Card.Body gap="2">
        <Flex gap="4">
          <Avatar.Root size="2xl" shape="full">
            <Avatar.Fallback name={friendDetail.name} />
            <Avatar.Image src={friendDetail.avatarUrl} />
          </Avatar.Root>
          <Stack flex="1">
            <Heading>{friendDetail.name}</Heading>
            <Text
              color={
                noExpensesYet ? "gray.500" : haveIPaid ? "green.500" : "red.500"
              }
            >
              {expenseText}
            </Text>
          </Stack>
          {!isModifyingCurrentFriend && (
            <Button
              size="xs"
              colorPalette="teal"
              variant="outline"
              alignSelf="center"
              onClick={() => setModifyBillSplitForFriendId(friendDetail.id)}
            >
              <Icon size="sm">
                <PencilIcon />
              </Icon>
              Modify
            </Button>
          )}
          {isModifyingCurrentFriend && (
            <Button
              size="xs"
              colorPalette="red"
              variant="outline"
              alignSelf="center"
              onClick={() => setModifyBillSplitForFriendId(null)}
            >
              <Icon size="sm">
                <X />
              </Icon>
              Cancel
            </Button>
          )}
        </Flex>
      </Card.Body>
    </Card.Root>
  );
};

export default FriendExpenseCard;
