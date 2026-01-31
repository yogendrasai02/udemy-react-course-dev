import type { Friend } from "@/types/Friend";
import {
  Alert,
  Button,
  Card,
  Field,
  NativeSelect,
  NumberInput,
  Stack,
} from "@chakra-ui/react";
import { useState } from "react";

type ModifyBillSplitProps = {
  friends: Friend[];
  onUpdateFriendBillSplit: (
    friendId: string,
    updatedBillValue: number,
    updatedMyExpense: number,
    updatedFriendExpense: number,
    updatedPaidBy: "me" | "friend",
  ) => void;
  modifyBillSplitForFriendId: string;
  setModifyBillSplitForFriendId: (id: string | null) => void;
};

const ModifyBillSplit = ({
  friends,
  onUpdateFriendBillSplit,
  modifyBillSplitForFriendId,
  setModifyBillSplitForFriendId,
}: ModifyBillSplitProps) => {
  const friend = friends.find((f) => f.id === modifyBillSplitForFriendId);

  const [billValue, setBillValue] = useState<number>(0);
  const [myExpense, setMyExpense] = useState<number>(0);
  const [friendExpense, setFriendExpense] = useState<number>(0);
  const [paidBy, setPaidBy] = useState<"me" | "friend">("me");

  return (
    <Card.Root size="lg">
      <Card.Header>
        <Card.Title>Modify bill split for {friend!.name}</Card.Title>
      </Card.Header>
      <Card.Body>
        <Stack gap="12" css={{ "--field-label-width": "170px" }}>
          <Field.Root orientation="horizontal" required>
            <Field.Label>
              Bill Value (in $) <Field.RequiredIndicator />{" "}
            </Field.Label>
            <NumberInput.Root
              flex="1"
              value={billValue.toString()}
              onValueChange={(e) => {
                setBillValue(+e.value);
                setMyExpense(+e.value / 2);
                setFriendExpense(+e.value / 2);
              }}
            >
              <NumberInput.Control />
              <NumberInput.Input />
            </NumberInput.Root>
          </Field.Root>
          <Field.Root orientation="horizontal" required>
            <Field.Label>
              Your expense <Field.RequiredIndicator />
            </Field.Label>
            <NumberInput.Root
              flex="1"
              value={myExpense.toString()}
              onValueChange={(e) => {
                const newMyExpense = +e.value;
                if (newMyExpense > billValue) {
                  return;
                }
                setMyExpense(+e.value);
                setFriendExpense(billValue - +e.value);
              }}
            >
              <NumberInput.Control />
              <NumberInput.Input />
            </NumberInput.Root>
          </Field.Root>
          <Field.Root orientation="horizontal" required>
            <Field.Label>
              {friend!.name}'s expense <Field.RequiredIndicator />
            </Field.Label>
            <NumberInput.Root
              flex="1"
              value={friendExpense.toString()}
              disabled
            >
              <NumberInput.Control />
              <NumberInput.Input />
            </NumberInput.Root>
          </Field.Root>
          <Field.Root orientation="horizontal" required>
            <Field.Label>
              Bill paid by <Field.RequiredIndicator />
            </Field.Label>
            <NativeSelect.Root flex="1">
              <NativeSelect.Field
                value={paidBy}
                onChange={(e) => {
                  setPaidBy(e.currentTarget.value as "me" | "friend");
                }}
              >
                <option value="me">You</option>
                <option value="friend">{friend!.name}</option>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
          <Alert.Root status="info" title="Preview of split">
            <Alert.Indicator />
            <Alert.Title>
              {paidBy === "me"
                ? `You lent $${friendExpense} to ${friend!.name}`
                : `${friend!.name} lent you $${myExpense}`}
            </Alert.Title>
          </Alert.Root>
          <Button
            alignSelf="flex-start"
            onClick={() => {
              onUpdateFriendBillSplit(
                friend!.id,
                billValue,
                myExpense,
                friendExpense,
                paidBy,
              );
              setModifyBillSplitForFriendId(null);
            }}
          >
            Update split
          </Button>
        </Stack>
      </Card.Body>
    </Card.Root>
  );
};

export default ModifyBillSplit;
