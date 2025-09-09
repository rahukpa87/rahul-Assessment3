import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    rows: 0,
    cols: 0,
    table1: [],
    table2: [],
    addedMatrix: [],
};

const matrixSlice = createSlice({
    name: "matrix",
    initialState,
    reducers: {
        generateTables: (state, action) => {
            const { rows, cols } = action.payload;
            state.rows = rows;
            state.cols = cols;

            const table1 = [];
            const table2 = [];

            for (let i = 0; i < rows; i++) {
                const row1 = [];
                const row2 = [];
                for (let j = 0; j < cols; j++) {
                    row1.push(i + j);
                    row2.push(i * j);
                }
                table1.push(row1);
                table2.push(row2);
            }

            state.table1 = table1;
            state.table2 = table2;
            state.addedMatrix = [];
        },
        addMatrix: (state) => {
            const added = [];

            for (let i = 0; i < state.rows; i++) {
                const row = [];
                for (let j = 0; j < state.cols; j++) {
                    row.push(state.table1[i][j] + state.table2[i][j]);
                }
                added.push(row);
            }

            state.addedMatrix = added;
        },
    },
});

export const { generateTables, addMatrix } = matrixSlice.actions;
export default matrixSlice.reducer;
