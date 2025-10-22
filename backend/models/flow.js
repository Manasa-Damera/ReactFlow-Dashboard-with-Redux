const mongoose = require('mongoose');

const positionSchema = new mongoose.Schema({
  x: { type: Number, required: true },
  y: { type: Number, required: true },
});

const nodeDataSchema = new mongoose.Schema({
  label: { type: String, default: 'Unnamed' },
  description: { type: String, default: '' },
});

const nodeSchema = new mongoose.Schema({
  id: { type: String, required: true },
  type: { type: String, enum: ['action', 'group'], required: true },
  position: { type: positionSchema, required: true },
  data: { type: nodeDataSchema, default: () => ({}) },
  parentId: { type: String, default: null },
  extent: { type: String, default: null },
  style: {
    type: {
      width: { type: Number, default: null },
      height: { type: Number, default: null },
      border: { type: String, default: null },
      background: { type: String, default: null },
    },
    default: null,
  },
});

const edgeSchema = new mongoose.Schema({
  id: { type: String, required: true },
  source: { type: String, required: true },
  target: { type: String, required: true },
  type: { type: String, default: 'straight' },
  animated: { type: Boolean, default: true },
  selectable: { type: Boolean, default: true },
  deletable: { type: Boolean, default: true },
  label: { type: String, default: 'any label' },
  style: {
    type: {
      stroke: { type: String, default: '#4caf50' },
    },
    default: () => ({ stroke: '#4caf50' }),
  },
  markerEnd: {
    type: {
      markerType: { type: String, enum: ['arrow'], default: 'arrow' },
      color: { type: String, default: '#4caf50' },
    },
    default: () => ({ markerType: 'arrow', color: '#4caf50' }), 
  },
});

const flowSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true,
  },
  nodes: {
    type: [nodeSchema],
    default: [],
  },
  edges: {
    type: [edgeSchema],
    default: [],
  },
  data: {
    name: { type: String, default: '' },
    description: { type: String, default: '' },
  },
}, { timestamps: true });   // mongodb gives createdAt and updatedAt 

module.exports = mongoose.model('Flow', flowSchema);