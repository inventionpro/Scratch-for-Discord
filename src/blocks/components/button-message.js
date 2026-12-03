import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { Types } from '../types.js';

const blockName = 'comp_button_message';
const blockData = {
  message0: '%{BKY_COMP_BUTTON_MESSAGE}',
  colour: '#a55b80',
  output: Types.Message,
  tooltip: '%{BKY_COMP_BUTTON_MESSAGE_TOOLTIP}'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = () => {
  return ['interaction.message', javascriptGenerator.ORDER_NONE];
};
