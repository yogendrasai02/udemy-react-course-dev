import { Grid, GridItem, Heading, Stack } from "@chakra-ui/react";
import "./App.css";
import { generateRandomAvatarUrl, generateRandomId } from "./utils/utils";
import type { Friend } from "./types/Friend";
import FriendExpenseCard from "./components/FriendExpenseCard";
import ModifyBillSplit from "./components/ModifyBillSplit";
import { useState } from "react";
import AddNewFriend from "./components/AddNewFriend";

const INITIAL_FRIENDS: Friend[] = [
  {
    id: generateRandomId(),
    name: "Kingston",
    avatarUrl: generateRandomAvatarUrl(),
    billSplit: {
      billValue: 100,
      myExpense: 60,
      friendExpense: 40,
      paidBy: "me",
    },
  },
  {
    id: generateRandomId(),
    name: "Sarah",
    avatarUrl: generateRandomAvatarUrl(),
    billSplit: {
      billValue: 80,
      myExpense: 30,
      friendExpense: 50,
      paidBy: "friend",
    },
  },
];

function App() {
  const [modifyBillSplitForFriendId, setModifyBillSplitForFriendId] = useState<
    string | null
  >(null);

  const [friends, setFriends] = useState<Friend[]>(INITIAL_FRIENDS);

  function onAddFriend(friendName: string, avatarUrl: string) {
    const newFriend: Friend = {
      id: generateRandomId(),
      name: friendName,
      avatarUrl,
      billSplit: {
        billValue: 0,
        myExpense: 0,
        friendExpense: 0,
        paidBy: "me",
      },
    };
    setFriends((prevFriends) => [...prevFriends, newFriend]);
  }

  function onUpdateFriendBillSplit(
    friendId: string,
    updatedBillValue: number,
    updatedMyExpense: number,
    updatedFriendExpense: number,
    updatedPaidBy: "me" | "friend",
  ) {
    setFriends((prevFriends) =>
      prevFriends.map((friend) =>
        friend.id === friendId
          ? {
              ...friend,
              billSplit: {
                billValue: updatedBillValue,
                myExpense: updatedMyExpense,
                friendExpense: updatedFriendExpense,
                paidBy: updatedPaidBy,
              },
            }
          : friend,
      ),
    );
  }

  return (
    <main id="app" style={{ padding: "24px" }}>
      <Heading marginBottom="6">EAT N SPLIT</Heading>
      <Grid templateColumns="1fr 1fr" gap="8">
        <GridItem>
          <Stack gap="4">
            {friends.map((friendDetail) => (
              <FriendExpenseCard
                friendDetail={friendDetail}
                modifyBillSplitForFriendId={modifyBillSplitForFriendId}
                setModifyBillSplitForFriendId={setModifyBillSplitForFriendId}
                key={friendDetail.id}
              />
            ))}
            <AddNewFriend onAddFriend={onAddFriend} />
          </Stack>
        </GridItem>
        {modifyBillSplitForFriendId !== null && (
          <GridItem>
            <ModifyBillSplit
              friends={friends}
              onUpdateFriendBillSplit={onUpdateFriendBillSplit}
              modifyBillSplitForFriendId={modifyBillSplitForFriendId}
              setModifyBillSplitForFriendId={setModifyBillSplitForFriendId}
            />
          </GridItem>
        )}
      </Grid>
    </main>
  );
}

export default App;
